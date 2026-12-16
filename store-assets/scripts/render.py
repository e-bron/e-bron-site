"""Render the store screenshots from src/screens.html at the exact store sizes.

App Store  : iPhone 6.9" — 1320 x 2868 (5 files)  -> app-store/
Google Play: phone       — 1080 x 1920 (5 files)  -> play-store/
Google Play: feature graphic 1024 x 500           -> play-store/feature-graphic.png

Every file is saved as an RGB PNG (no alpha channel), which both stores accept.
Usage: python scripts/render.py [shot ...]   (default: everything)
"""
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src" / "screens.html"
BROWSERS = [
    Path("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"),
    Path("C:/Program Files/Google/Chrome/Application/chrome.exe"),
]
NAMES = {"1": "salonlar", "2": "xerite", "3": "ustalar", "4": "vaxt", "5": "usta-paneli"}
JOBS = (
    [(s, "ios", 440, 956, 3, (1320, 2868), ROOT / "app-store" / f"{s}-{n}.png") for s, n in NAMES.items()]
    + [(s, "android", 360, 640, 3, (1080, 1920), ROOT / "play-store" / f"{s}-{n}.png") for s, n in NAMES.items()]
    + [("feature", "android", 1024, 500, 2, (1024, 500), ROOT / "play-store" / "feature-graphic.png")]
)


def browser() -> Path:
    for b in BROWSERS:
        if b.exists():
            return b
    sys.exit("Edge or Chrome not found")


def shoot(shot, plat, w, h, dpr, size, out):
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        raw = Path(tmp) / "raw.png"
        url = SRC.as_uri() + f"?shot={shot}&p={plat}"
        subprocess.run([
            str(browser()), "--headless=new", "--disable-gpu", "--hide-scrollbars",
            "--allow-file-access-from-files", f"--user-data-dir={tmp}/profile",
            f"--window-size={w},{h}", f"--force-device-scale-factor={dpr}",
            "--virtual-time-budget=8000", "--run-all-compositor-stages-before-draw",
            f"--screenshot={raw}", url,
        ], check=True, capture_output=True, timeout=120)
        img = Image.open(raw).convert("RGB")
        if img.size != (w * dpr, h * dpr):
            print(f"  warning: browser gave {img.size}, expected {(w * dpr, h * dpr)}")
        if img.size != size:
            img = img.resize(size, Image.LANCZOS)
        img.save(out, "PNG", optimize=True)
        print(f"{out.relative_to(ROOT)}  {img.size[0]}x{img.size[1]}  {img.mode}")


if __name__ == "__main__":
    only = set(sys.argv[1:])
    for job in JOBS:
        if not only or job[0] in only:
            shoot(*job)
