import json
import os

ROOT = "."
DIRS = ["Maps", "Market", "Entertainment", "Fashion", "News"]
HIDDEN = {
    "readme.md",
    "index.html",
    ".nojekyll",
    ".gitignore",
    "directories.json",
    "egg-header.js",
    "dir-index.html",
    "subdir-index.html",
    "build-manifesto.py",
    "sync-pages.sh",
}

def safe_mtime(dpath, fname):
    try:
        return os.path.getmtime(os.path.join(dpath, fname))
    except OSError:
        return 0.0

manifest = {"": []}

for name in sorted(os.listdir(ROOT)):
    if name.startswith(".") or name.lower() in HIDDEN:
        continue
    full = os.path.join(ROOT, name)
    if os.path.isdir(full):
        manifest[""].append({"name": name, "path": name, "type": "dir"})
    elif os.path.isfile(full):
        manifest[""].append({"name": name, "path": name, "type": "file"})

for d in DIRS:
    dpath = os.path.join(ROOT, d)
    if not os.path.isdir(dpath):
        manifest[d] = []
        continue
    entries = []
    for name in sorted(os.listdir(dpath), key=lambda s: safe_mtime(dpath, s)):
        low = name.lower()
        if name.startswith(".") or low in {"index.html", "dir-index.html"}:
            continue
        fpath = os.path.join(dpath, name)
        if os.path.isfile(fpath):
            entries.append({"name": name, "path": f"{d}/{name}", "type": "file"})
        elif os.path.isdir(fpath):
            entries.append({"name": name, "path": f"{d}/{name}", "type": "dir"})
    manifest[d] = entries

with open("directories.json", "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)

print("Generated directories.json")

