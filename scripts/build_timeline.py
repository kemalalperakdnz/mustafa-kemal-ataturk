#!/usr/bin/env python3
"""Parse data/ataturk-chronology.txt and emit js/timeline-data.js."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INPUT = ROOT / "data" / "ataturk-chronology.txt"
OUTPUT = ROOT / "js" / "timeline-data.js"

PERIOD_RE = re.compile(r"^(\d{4})-(\d{4})$")
YEAR_RE = re.compile(r"^\d{4}$")
MONTHS = (
    "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
    "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
)

PERIOD_META: dict[str, dict[str, str]] = {
    "1881-1904": {
        "label": "1881-1904",
        "subtitle": "Doğum, eğitim ve gençlik yılları",
    },
    "1905-1918": {
        "label": "1905-1918",
        "subtitle": "Osmanlı Ordusu'ndaki askerî kariyer",
    },
    "1919-1922": {
        "label": "1919-1922",
        "subtitle": "Kurtuluş Savaşı ve Millî Mücadele",
    },
    "1923-1938": {
        "label": "1923-1938",
        "subtitle": "Cumhuriyet'in kuruluşu ve inkılaplar dönemi",
    },
}


def looks_like_date(text: str) -> bool:
    text = text.strip()
    if not text or len(text) > 45:
        return False
    if re.match(r"^\d{1,2}/\d{1,2}/\d{4}$", text):
        return True
    if re.match(r"^\d{1,2}\s+(" + "|".join(MONTHS) + r")\s+\d{4}", text):
        return True
    if re.match(r"^(" + "|".join(MONTHS) + r")\s+\d{4}", text):
        return True
    if re.search(r"\d{4}", text) and any(month in text for month in MONTHS):
        return True
    return False


def split_event_line(line: str) -> tuple[str, str] | None:
    line = line.strip()

    tight = re.match(r"^(.+?\d{4})\s*-\s+(.+)$", line)
    if tight:
        left, desc = tight.group(1).strip(), tight.group(2).strip()
        if looks_like_date(left):
            return left, desc

    for sep in (" - ", ": "):
        if sep not in line:
            continue
        left, desc = line.split(sep, 1)
        left = left.strip()
        desc = desc.strip()
        if looks_like_date(left):
            return left, desc

    return None


def short_title(text: str, limit: int = 72) -> str:
    text = text.strip()
    if len(text) <= limit:
        return text
    cut = text[:limit]
    if " " in cut:
        cut = cut.rsplit(" ", 1)[0]
    return cut.rstrip(".,;:") + "…"


def parse_event_line(line: str, year: str) -> dict:
    line = line.strip()
    split = split_event_line(line)
    if split:
        left, desc = split
        return {
            "year": year,
            "date": left,
            "title": left,
            "desc": desc,
        }

    return {
        "year": year,
        "title": short_title(line),
        "desc": line,
    }


def ensure_period(periods: list[dict], period_key: str) -> dict:
    for period in periods:
        if period["id"] == period_key:
            return period

    meta = PERIOD_META.get(
        period_key,
        {"label": period_key, "subtitle": ""},
    )
    period = {
        "id": period_key,
        "label": meta["label"],
        "subtitle": meta["subtitle"],
        "events": [],
    }
    periods.append(period)
    return period


def infer_early_period_key(year: str) -> str:
    return "1881-1904"


def parse_chronology(text: str) -> dict:
    periods: list[dict] = []
    current_period_key: str | None = None
    current_year: str | None = None

    for raw_line in text.splitlines():
        line = raw_line.strip()
        if not line:
            continue

        period_match = PERIOD_RE.match(line)
        if period_match:
            current_period_key = line
            ensure_period(periods, current_period_key)
            current_year = None
            continue

        if YEAR_RE.match(line):
            current_year = line
            if current_period_key is None:
                current_period_key = infer_early_period_key(current_year)
                ensure_period(periods, current_period_key)
            continue

        if current_year is None:
            continue

        if current_period_key is None:
            current_period_key = infer_early_period_key(current_year)
        period = ensure_period(periods, current_period_key)
        period["events"].append(parse_event_line(line, current_year))

    total_events = sum(len(period["events"]) for period in periods)
    return {"periods": periods, "totalEvents": total_events}


def event_to_js(event: dict) -> str:
    parts = [f'year: "{event["year"]}"']
    if event.get("date"):
        parts.append(f'date: {json.dumps(event["date"], ensure_ascii=False)}')
    parts.append(f'title: {json.dumps(event["title"], ensure_ascii=False)}')
    parts.append(f'desc: {json.dumps(event["desc"], ensure_ascii=False)}')
    return "{ " + ", ".join(parts) + " }"


def period_to_js(period: dict) -> str:
    events = ",\n      ".join(event_to_js(event) for event in period["events"])
    return (
        "    {\n"
        f'      id: {json.dumps(period["id"], ensure_ascii=False)},\n'
        f'      label: {json.dumps(period["label"], ensure_ascii=False)},\n'
        f'      subtitle: {json.dumps(period["subtitle"], ensure_ascii=False)},\n'
        f"      events: [\n      {events}\n      ]\n"
        "    }"
    )


def write_js(data: dict, output_path: Path) -> None:
    periods_js = ",\n".join(period_to_js(period) for period in data["periods"])
    content = (
        "/**\n"
        " * Atatürk kronolojisi — build_timeline.py tarafından üretildi.\n"
        " * Kaynak: data/ataturk-chronology.txt\n"
        " */\n"
        "window.ATATURK_CHRONOLOGY = {\n"
        f"  periods: [\n{periods_js}\n  ],\n"
        f"  totalEvents: {data['totalEvents']}\n"
        "};\n"
    )
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(content, encoding="utf-8")


def main() -> int:
    if not INPUT.exists():
        print(f"Hata: {INPUT} bulunamadı.", file=sys.stderr)
        return 1

    text = INPUT.read_text(encoding="utf-8")
    data = parse_chronology(text)
    write_js(data, OUTPUT)

    print(f"Oluşturuldu: {OUTPUT}")
    print(f"Dönem sayısı: {len(data['periods'])}")
    print(f"Toplam olay: {data['totalEvents']}")
    for period in data["periods"]:
        print(f"  - {period['label']}: {len(period['events'])} olay")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
