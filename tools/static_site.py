#!/usr/bin/env python3
"""Build the site as plain files, for any static host: no Worker, no R2.

    python tools/static_site.py EDITION OUT [--domain DOMAIN]

EDITION must be cut first (tools/edition.py cut EDITION --local-only). OUT, a folder that is
empty or not there yet, gets the app, the edition's engine and its GGUF under w/, and the
licenses. The GGUF is in pieces, which app/src/engine/parts.ts joins: hosts limit a file's size
(GitHub 100 MB, Cloudflare 25 MiB).
"""

import argparse
import os
import shutil
import subprocess
import sys
from pathlib import Path

import engine
import weights

ROOT = weights.ROOT
APP = ROOT / "app"
BUILT = APP / ".cloudflare" / "output" / "v1" / "workers" / "default" / "assets"
PIECE = 24 * 1024 * 1024


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("edition")
    p.add_argument("out", type=Path)
    p.add_argument("--domain", help="the custom domain, for GitHub Pages' CNAME file")
    args = p.parse_args()
    out = args.out.resolve()
    if out.exists() and any(f.name != ".git" for f in out.iterdir()):
        sys.exit(f"error: {out} isn't empty")

    rec = weights.load(args.edition)
    [gguf] = weights.published(rec, [], args.edition)
    data = weights.gguf_path(gguf["name"]).read_bytes()
    pieces = [data[i:i + PIECE] for i in range(0, len(data), PIECE)]
    env = os.environ | {"VITE_EDITION": args.edition, "VITE_GGUF_PARTS": str(len(pieces)),
                        "VITE_GGUF_SIZE": str(len(data))}
    subprocess.run([engine.tool("npm"), "run", "build"], cwd=APP, env=env, check=True)

    shutil.copytree(BUILT, out, dirs_exist_ok=True, ignore=shutil.ignore_patterns("_headers"))
    for key, path in engine.objects(args.edition, rec["engine"]["sha256"]):
        (out / "w" / key).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy(path, out / "w" / key)
    key = weights.public_key(args.edition, gguf, "gguf")
    for i, piece in enumerate(pieces):
        (out / "w" / f"{key}.{i}").write_bytes(piece)
    for name in ("LICENSE-MIT", "LICENSE-APACHE", "THIRD_PARTY_NOTICES"):
        shutil.copy(ROOT / name, out / f"{name}.txt")
    (out / ".nojekyll").touch()  # GitHub Pages: serve the files as they are
    if args.domain:
        (out / "CNAME").write_text(args.domain + "\n")
    print(f"{out}: {args.edition}, the GGUF in {len(pieces)} pieces")


if __name__ == "__main__":
    main()
