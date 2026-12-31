#!/usr/bin/env python3
"""Update docs/videos.json after a render so the Pages preview lists the new video."""

import datetime
import json
import os
import sys


def main() -> None:
    out = sys.argv[1] if len(sys.argv) > 1 else "out/video.mp4"
    name = os.path.basename(out)
    manifest_path = "docs/videos.json"

    try:
        with open(manifest_path, encoding="utf-8") as f:
            videos = json.load(f)
        if not isinstance(videos, list):
            videos = []
    except Exception:
        videos = []

    try:
        with open("input-props.json", encoding="utf-8") as f:
            props = json.load(f)
        if not isinstance(props, dict):
            props = {}
    except Exception:
        props = {}

    title = props.get("title") or os.environ.get("COMPOSITION", "Video")
    entry = {
        "file": name,
        "title": title,
        "composition": os.environ.get("COMPOSITION", ""),
        "date": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d"),
    }

    videos = [v for v in videos if isinstance(v, dict) and v.get("file") != name]
    videos.append(entry)

    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(videos, f, ensure_ascii=False, indent=2)
        f.write("\n")


if __name__ == "__main__":
    main()
