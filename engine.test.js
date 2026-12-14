const test=require("node:test"), assert=require("node:assert/strict");
const {parseCSV,compare}=require("./engine");
const run=(a,b)=>compare(parseCSV("id,bin\n"+a),parseCSV("id,bin\n"+b),"id","bin");
test("whole record reorder",()=>assert.equal(run("1,A\n2,B","2,B\n1,A").counts.differences,0));
test("trace old to new",()=>assert.deepEqual(run("1,A\n2,B\n3,C","2,A\n1,C\n3,B").cycles,[["1","2","3"]]));
test("duplicates suppress claims",()=>assert.equal(run("1,A\n2,B\n3,A","1,B\n2,A\n3,A").cycles.length,0));
test("partial move",()=>assert.equal(run("1,A\n2,B","1,C\n2,A").cycles.length,0));
test("zeros",()=>assert.equal(run("1,001","1,1").changes[0].kind,"Leading zeros lost"));
test("key changed",()=>assert.deepEqual(run("01,X","1,X").changes.map(c=>c.kind),["Removed","Added"]));
test("quoted fields",()=>assert.deepEqual(parseCSV('\uFEFFid,x\r\n1,"a,""b""\nc"').data,[["1",'a,"b"\nc']]));
test("invalid input",()=>{for(const a of ["1,A\n1,B",",x","1,x,y",'1,"x']) assert.throws(()=>run(a,"1,B"))});
test("column order",()=>assert.equal(compare(parseCSV("x,y\n1,2"),parseCSV("y,x\n2,1"),"x","y").counts.differences,0));
test("10k rotation",()=>{
 const rows=n=>Array.from({length:10000},(_,i)=>i+","+(i+n)%10000).join("\n");
 assert.equal(run(rows(0),rows(1)).counts.rotated,10000)
});
