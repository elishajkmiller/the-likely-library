import { describe, expect, it } from "vitest";
import { chunked } from "./fixtures";
import { joined } from "./parts";

const FILE = new Uint8Array(25_000).map((_, i) => i % 251);
const PIECE = 10_000;

function host(missing?: number) {
  const asked: string[] = [];
  const fetch = async (path: string) => {
    asked.push(path);
    const i = Number(path.split(".").pop());
    if (Number.isNaN(i)) return new Response("other");
    if (i === missing) return new Response(null, { status: 404 });
    return chunked(FILE.slice(i * PIECE, (i + 1) * PIECE));
  };
  return { fetch, asked };
}

describe("joined", () => {
  it("reads the pieces in order as one file, with its size", async () => {
    const { fetch, asked } = host();
    const response = await joined(fetch, 3, FILE.length)("/w/e/a.gguf");
    expect(response.headers.get("Content-Length")).toBe("25000");
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(FILE);
    expect(asked).toEqual(["/w/e/a.gguf.0", "/w/e/a.gguf.1", "/w/e/a.gguf.2"]);
  });
  it("leaves other files alone", async () => {
    const { fetch, asked } = host();
    expect(await (await joined(fetch, 3, FILE.length)("/w/e/a.wasm")).text()).toBe("other");
    expect(asked).toEqual(["/w/e/a.wasm"]);
  });
  it("fails on a missing piece, first or later", async () => {
    await expect(joined(host(0).fetch, 3, FILE.length)("/a.gguf")).rejects.toThrow("piece 0: 404");
    const response = await joined(host(2).fetch, 3, FILE.length)("/a.gguf");
    await expect(response.arrayBuffer()).rejects.toThrow("piece 2: 404");
  });
});
