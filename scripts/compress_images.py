"""Galeri görsellerini GitHub/web için sıkıştırır (yerinde)."""
from __future__ import annotations

import io
import json
import re
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMAGES = ROOT / "images"
JS_DATA = ROOT / "js" / "images-data.js"
MANIFEST = ROOT / "js" / "images-manifest.json"

MAX_SIDE = 1280
JPEG_QUALITY = 72


def to_rgb(img: Image.Image) -> Image.Image:
    if img.mode in ("RGBA", "LA"):
        bg = Image.new("RGB", img.size, (12, 12, 12))
        rgba = img.convert("RGBA")
        bg.paste(rgba, mask=rgba.split()[-1])
        return bg
    if img.mode == "P":
        return to_rgb(img.convert("RGBA"))
    if img.mode != "RGB":
        return img.convert("RGB")
    return img


def resize(img: Image.Image) -> Image.Image:
    w, h = img.size
    m = max(w, h)
    if m <= MAX_SIDE:
        return img
    scale = MAX_SIDE / m
    return img.resize((max(1, int(w * scale)), max(1, int(h * scale))), Image.Resampling.LANCZOS)


def write_jpeg(img: Image.Image, path: Path) -> int:
    buf = io.BytesIO()
    to_rgb(img).save(buf, format="JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)
    data = buf.getvalue()
    path.write_bytes(data)
    return len(data)


def natural_key(name: str):
    return [int(x) if x.isdigit() else x.lower() for x in re.split(r"(\d+)", name)]


def rebuild_manifest() -> int:
    files = [
        p
        for p in IMAGES.iterdir()
        if p.is_file() and p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp", ".gif", ".mp4"}
    ]
    files.sort(key=lambda p: natural_key(p.name))
    images = []
    for p in files:
        ext = p.suffix.lower().lstrip(".")
        if ext == "jpeg":
            ext = "jpg"
        images.append({"name": p.name, "src": f"images/{p.name}", "type": ext})
    payload = {"total": len(images), "images": images}
    MANIFEST.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    JS_DATA.write_text(
        "/** Ataturk galeri manifest - file:// ve http icin */\n"
        f"window.IMAGES_MANIFEST = {json.dumps(payload, ensure_ascii=False, separators=(',', ':'))};\n",
        encoding="utf-8",
    )
    return len(images)


def compress_one(path: Path) -> tuple[str, int, int]:
    before = path.stat().st_size
    ext = path.suffix.lower()

    if ext == ".mp4":
        return ("skip-video", before, before)

    with Image.open(path) as im:
        im.load()
        im = resize(im)

        if ext in {".jpg", ".jpeg"}:
            after = write_jpeg(im, path)
            if after >= before and max(Image.open(path).size) <= MAX_SIDE and before < 200_000:
                # Nadiren büyüyebilir; sorun değil
                pass
            return ("jpeg", before, after)

        if ext == ".png":
            jpg_twin = path.with_suffix(".jpg")
            # Aynı isimde jpg varsa png çoğunlukla mükerrer — jpg yeter, png'yi sil
            if jpg_twin.exists():
                path.unlink()
                return ("png-dup-removed", before, 0)
            after = write_jpeg(im, jpg_twin)
            path.unlink()
            return ("png-to-jpg", before, after)

        # diğerleri -> jpg
        target = path.with_suffix(".jpg")
        after = write_jpeg(im, target)
        if path != target and path.exists():
            path.unlink()
        return ("converted", before, after)


def main() -> None:
    files = sorted([p for p in IMAGES.iterdir() if p.is_file()], key=lambda p: natural_key(p.name))
    total_before = sum(p.stat().st_size for p in files)
    counts: dict[str, int] = {}
    print(f"Baslangic: {len(files)} dosya, {total_before / (1024 * 1024):.1f} MB")
    print(f"Ayar: max {MAX_SIDE}px, JPEG quality={JPEG_QUALITY}")

    # Snapshot isimleri — png silinince iterasyon bozulmasın
    for i, path in enumerate(list(files), 1):
        if not path.exists():
            continue
        try:
            action, before, after = compress_one(path)
        except Exception as exc:  # noqa: BLE001
            print(f"HATA {path.name}: {exc}")
            counts["error"] = counts.get("error", 0) + 1
            continue
        counts[action] = counts.get(action, 0) + 1
        if i % 250 == 0:
            print(f"  [{i}/{len(files)}]")

    files_after = [p for p in IMAGES.iterdir() if p.is_file()]
    total_after = sum(p.stat().st_size for p in files_after)
    total_count = rebuild_manifest()
    print("---")
    print(f"Sonuc: {len(files_after)} dosya, {total_after / (1024 * 1024):.1f} MB")
    print(f"Manifest: {total_count} gorsel")
    print("Islemler:", counts)
    print(f"Kucultme: {(total_before - total_after) / (1024 * 1024):.1f} MB")


if __name__ == "__main__":
    main()
