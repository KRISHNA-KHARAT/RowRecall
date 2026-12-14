# RowRecall engineering brief

An operator sorts one column in a CSV. The row count and total stay the same but three orders now point to the wrong dispatch bins. Can we reconstruct the move without guessing?

Compare two UTF-8 CSV snapshots locally. Match by a stable unique key. Track one selected field at a time. Ignore whole-row moves. Show each mismatch. Draw a closed route only if every moved value is unique in both snapshots. Reject ambiguous keys. Offer a synthetic example and a summary without raw values. Never edit the source.

Acceptance test: a three-way bin rotation is visible, a legitimate reorder is quiet and repeated bin names never produce a speculative route.
