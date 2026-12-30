// The Web Worker that runs the engine, off the UI thread: the worker protocol (./protocol.ts),
// served by ./serve.ts, with the engine and the files from R2 on this origin, the GGUF kept in the
// Cache API (./cache.ts).
import { cached } from "./cache";
import { loadEngine } from "./load";
import { joined } from "./parts";
import { serve, type Port } from "./serve";

/** Set only by tools/static_site.py: how many pieces the GGUF is in, and its size. */
const { VITE_GGUF_PARTS: parts, VITE_GGUF_SIZE: size } = import.meta.env;
const get = (path: string) => fetch(path);

serve(self as unknown as Port, { engine: loadEngine, ...cached(parts ? joined(get, Number(parts), Number(size)) : get) });
