// The GGUF on a static host (tools/static_site.py): in numbered pieces, `<path>.0`, `<path>.1`...,
// under the host's file size limit, read here as the one file they make.

/** `fetch`, with each `.gguf` joined from its pieces: `count` of them, `size` bytes in all. */
export function joined(fetch: (path: string) => Promise<Response>, count: number, size: number) {
  return async (path: string): Promise<Response> => {
    if (!path.endsWith(".gguf")) return fetch(path);
    const piece = async (i: number) => {
      const response = await fetch(`${path}.${i}`);
      if (response.ok && response.body) return response;
      void response.body?.cancel();
      throw new Error(`piece ${i}: ${response.status} ${response.statusText}`);
    };
    let reader = (await piece(0)).body!.getReader();
    let next = 1;
    const body = new ReadableStream<Uint8Array>({
      async pull(controller) {
        for (;;) {
          const chunk = await reader.read();
          if (!chunk.done) return controller.enqueue(chunk.value);
          if (next === count) return controller.close();
          reader = (await piece(next++)).body!.getReader();
        }
      },
      cancel: (reason) => reader.cancel(reason),
    });
    return new Response(body, { headers: { "Content-Length": String(size) } });
  };
}
