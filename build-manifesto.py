import json
import os

ROOT = "."
DIRS = ["Maps", "Market", "Entertainment", "Fashion", "News"]
HIDDEN = {
    "readme.md",
    "index.html",
    ".nojekyll",
    "directories.json",
    "egg-header.js",
    "subdir-index.html",
    "build-manifest.py",
}

manifest = {"": []}

for name in sorted(os.listdir(ROOT)):
    if name.startswith(".git") or name.lower() in HIDDEN:
        continue
    full = os.path.join(ROOT, name)
    if os.path.isdir(full):
        manifest[""].append({"name": name, "path": name, "type": "dir"})
    elif os.path.isfile(full):
        manifest[""].append({"name": name, "path": name, "type": "file"})

for d in DIRS:
    dpath = os.path.join(ROOT, d)
    if not os.path.isdir(dpath):
        continue
    entries = []
    for name in sorted(os.listdir(dpath), key=lambda s: os.path.getmtime(os.path.join(dpath, s))):
        if name.startswith(".") or name.lower() == "index.html":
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

