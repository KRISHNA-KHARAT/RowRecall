"use strict";
function parseCSV(text) {
  text = text.replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n");
  if(text.length>500000) throw Error("Limit each CSV to 500,000 characters.");
  const rows=[];
  let row=[], value="", quoted=false, closed=false;
  for(let i=0;i<=text.length;i++){
    const c=text[i]??"\n";
    if(quoted){
      if(c!=='"') value+=c;
      else if(text[i+1]==='"'){value+='"';i++}
      else {quoted=false;closed=true}
    } else if(c===',' || c==='\n'){
      if(c==='\n' && !row.length && !value && !closed) continue;
      row.push(value);value="";closed=false;
      if(c==='\n'){rows.push(row);row=[]}
    } else if(closed) throw Error("Unexpected text after a closing quote.");
    else if(c==='"'){
      if(value) throw Error("Unexpected quote inside a field.");
      quoted=true;
    } else value+=c;
  }
  if(quoted) throw Error("Unclosed quoted field.");
  const [headers,...data]=rows;
  if(!headers || headers.length<2 || headers.some(h=>!h.trim()) || new Set(headers).size!==headers.length)
    throw Error("Use at least two distinct, named columns.");
  if(data.some(r=>r.length!==headers.length)) throw Error("A record has the wrong number of fields.");
  if(data.length>10000) throw Error("Limit each CSV to 10,000 records.");
  return {headers,data};
}

function compare(before,after,key,field){
  if(key===field) throw Error("Choose a different field from the key.");
  function index(table,side){
    const k=table.headers.indexOf(key), f=table.headers.indexOf(field), map=new Map();
    if(k<0||f<0) throw Error("Both columns must exist in each CSV.");
    for(const r of table.data){
      if(!r[k].trim()||map.has(r[k])) throw Error(side+" has a blank or repeated key. Choose a unique column.");
      map.set(r[k],r[f]);
    }
    return map;
  }
  const a=index(before,"Original"), b=index(after,"Export");
  if(!a.size&&!b.size) throw Error("Add some records first.");
  function owners(map){
    const seen=new Map();
    for(const [id,v] of map) seen.set(v,seen.has(v)?null:id);
    return seen;
  }
  const old=owners(a),fresh=owners(b), edges=new Map(), changes=[];
  for(const id of new Set([...a.keys(),...b.keys()])){
    const from=a.get(id), to=b.get(id);
    if(from===to) continue;
    const kind=from===undefined?"Added":to===undefined?"Removed":
      /^0+\d+$/.test(from)&&from.replace(/^0+(?=\d)/,"")===to?"Leading zeros lost":"Changed";
    changes.push({id,from,to,kind});
    if(from?.trim() && old.get(from)===id && fresh.get(from)) edges.set(id,fresh.get(from));
  }
  // Edges point from the old owner to the new one. Only closed walks qualify.
  const seen=new Set(), cycles=[];
  for(const start of edges.keys()){
    let cur=start;
    const path=[];
    while(edges.has(cur)&&!seen.has(cur)){
      seen.add(cur);path.push(cur);cur=edges.get(cur);
    }
    if(cur===start && path.length>1) cycles.push(path);
  }
  const counts={original:a.size,exported:b.size,differences:changes.length,
    cycles:cycles.length,rotated:cycles.reduce((s,x)=>s+x.length,0)};
  return {counts,changes,cycles};
}
if(typeof module!=="undefined") module.exports={parseCSV,compare};
