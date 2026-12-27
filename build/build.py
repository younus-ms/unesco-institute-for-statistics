#!/usr/bin/env python3
"""Assemble the single-file app from the snapshot, the shell, the engine parts
and the analysis files.

    python3 build/build.py
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def main():
    snap = open(os.path.join(ROOT, "data", "snapshot.json"), encoding="utf-8").read()
    shell = open(os.path.join(ROOT, "build", "shell.html"), encoding="utf-8").read()
    jsdir = os.path.join(ROOT, "build", "js")
    parts = sorted(f for f in os.listdir(jsdir) if f.endswith(".js"))
    engine = "\n".join(open(os.path.join(jsdir, f), encoding="utf-8").read() for f in parts)
    anadir = os.path.join(ROOT, "build", "ana")
    afiles = sorted(f for f in os.listdir(anadir) if f.endswith(".js"))
    anajs = "\n".join(open(os.path.join(anadir, f), encoding="utf-8").read() for f in afiles)
    assert "/*__ANALYSES__*/" in engine
    engine = engine.replace("/*__ANALYSES__*/", anajs)
    html = shell.replace("/*__DATA__*/", snap).replace("/*__APPJS__*/", engine)
    out = os.path.join(ROOT, "app", "UIS-Education.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(html)
    print("engine parts:", len(parts), "analysis files:", len(afiles))
    print("app/UIS-Education.html:", os.path.getsize(out), "bytes")

if __name__ == "__main__":
    main()
