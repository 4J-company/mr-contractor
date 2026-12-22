# RCU and hazard pointers

Both mechanisms solve the same lifetime bug. A reader loads a pointer and keeps using the object. A writer swaps in a new object and must not delete the old one until that reader is done. Neither mechanism, by itself, makes one frame observe one object. That requires the frame to keep the pointer it loaded.

## Performance

Reads dominate this workload, and reloads are rare. That is the case both mechanisms are built for.

RCU makes the reader cheaper. Entering a read region does not publish the address of each object. Inside the region, the reader loads the current pointer and uses it, with no retry. The cost shows up on the write side: retiring an object waits until every read region that might have seen it has ended. One slow frame delays reclamation of every object retired before that frame ends. Memory held by retired objects is therefore not tightly bounded.

Hazard pointers make the reader do a bit more work. Before using an object, the reader publishes that object's address, then reloads the source pointer and retries if it changed. Reclamation skips only objects that some reader has published. Garbage stays bounded by the number of active hazard pointers, and one slow reader holds only the objects it pinned.

For a hot `get()` path, RCU wins on reader cost. Hazard pointers win when a reader may hold an object for a long or unpredictable time and memory must stay bounded. Asset reload is read-mostly and frame-bounded, so the RCU tradeoff fits.

## Ergonomics

RCU matches a frame loop. The frame opens a region, reads any number of published objects, and closes the region. The reader never retries, and the code reads like a scoped lock. The rules are easy to state and easy to violate: every use of the pointer must sit inside the region, and a region must not call the operation that waits for reclamation. A forgotten region end stalls every later free.

Hazard pointers match code that protects one object at a time. The reader must protect, recheck, use, and release. Protecting with an empty hazard-pointer handle is undefined behavior, and a failed recheck means the object may already be retired. That ceremony is the price of bounding memory and of protecting only the objects actually in use. It is a poor fit for "give me one const reference for the whole frame," because the pin has to last for the whole frame anyway.

Standard `<rcu>` and `<hazard_pointer>` are C++26 facilities and are not available in the GCC 16 / Clang 23 libraries this repo builds with. The wrapper implements a small frame epoch rather than take a Folly dependency.

## Recommendation

Use frame-scoped RCU-style reclamation. Snapshot the pointer at `begin_frame()` so the frame sees one object, publish reloads without waiting for a globally idle moment, and destroy a retired object only after the frames that could have seen it have ended.

Overlapped frames do not block publication. They delay destruction of the object those frames already snapshotted. A frame that starts after the publish snapshots the new pointer, so it does not keep the retired object alive. Reclamation waits until every frame that was already open at the swap has ended. The memory stays unreclaimed only while at least one of those earlier frames is still open.
