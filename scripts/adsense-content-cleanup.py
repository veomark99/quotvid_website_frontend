#!/usr/bin/env python3
"""AdSense readiness: unpublish translation noise, dedupe posts, strip old platform refs."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BLOG = ROOT / "content" / "blog"

KEEP_TRANSLATION_LANGS = {"es", "fr", "de"}
UNPUBLISH_SLUGS = {
    "how-to-brand-your-quote-videos-with-logo-watermark",
}

PLATFORM_REPLACEMENTS: list[tuple[str, str]] = [
    (r"TikTok(?:'s| and YouTube Shorts| and Pinterest|, TikTok|, and TikTok)?", "YouTube Shorts and Pinterest"),
    (r"YouTube Shorts and Pinterest and YouTube Shorts and Pinterest", "YouTube Shorts and Pinterest"),
    (r"Instagram(?: Reels| Stories| carousels|-style)?", "Pinterest"),
    (r"Facebook Pages?", "Pinterest boards"),
    (r"5 platforms", "2 platforms"),
    (r"five platforms", "two platforms"),
    (r"Unlike Pinterest's pure scroll feed", "Unlike pure scroll-only feeds"),
    (r"Unlike pure scroll-only feeds, Pinterest behaves", "On Pinterest, the feed behaves"),
    (r"Pinterest-style hashtag stacks", "hashtag-only strategies"),
    (r"viral follow-count expectations on Pinterest \(wrong metric\)", "follower counts alone on Pinterest (wrong metric)"),
    (r"static carousel posts", "static image posts"),
    (r"pipeline used for YouTube Shorts and Pinterest and YouTube Shorts and Pinterest", "pipeline used for YouTube Shorts and Pinterest"),
]


def parse_frontmatter(raw: str) -> tuple[str, str, str]:
    if not raw.startswith("---"):
        return "", raw, raw
    end = raw.find("\n---", 3)
    if end == -1:
        return "", raw, raw
    fm = raw[3:end]
    body = raw[end + 4 :].lstrip("\n")
    return fm, body, raw


def set_fm_field(fm: str, key: str, value: str) -> str:
    pattern = rf"^{re.escape(key)}:.*$"
    line = f"{key}: {value}"
    if re.search(pattern, fm, re.M):
        return re.sub(pattern, line, fm, count=1, flags=re.M)
    return fm.rstrip() + f"\n{line}"


def has_field(fm: str, key: str) -> bool:
    return bool(re.search(rf"^{re.escape(key)}:", fm, re.M))


def lang_from_fm(fm: str) -> str:
    m = re.search(r"^lang:\s*(\S+)", fm, re.M)
    return m.group(1) if m else "en"


def translation_of(fm: str) -> str | None:
    m = re.search(r"^translationOf:\s*(\S+)", fm, re.M)
    return m.group(1) if m else None


def clean_platform_refs(text: str) -> str:
    out = text
    for pat, repl in PLATFORM_REPLACEMENTS:
        out = re.sub(pat, repl, out, flags=re.I)
    return out


def main() -> None:
    unpublished = 0
    cleaned = 0

    for path in sorted(BLOG.glob("*.mdx")):
        slug = path.stem
        raw = path.read_text(encoding="utf-8")
        fm, body, _ = parse_frontmatter(raw)
        if not fm:
            continue

        changed = False
        lang = lang_from_fm(fm)
        trans = translation_of(fm)
        published = not re.search(r"^published:\s*false", fm, re.M)

        should_unpublish = slug in UNPUBLISH_SLUGS
        if trans and lang not in KEEP_TRANSLATION_LANGS:
            should_unpublish = True

        if should_unpublish and published:
            fm = set_fm_field(fm, "published", "false")
            changed = True
            unpublished += 1

        if not should_unpublish and published:
            new_body = clean_platform_refs(body)
            new_fm = clean_platform_refs(fm)
            if new_body != body or new_fm != fm:
                fm, body = new_fm, new_body
                changed = True
                cleaned += 1
            if not has_field(fm, "authorSlug"):
                fm = set_fm_field(fm, "authorSlug", "quotvid-editorial")
                changed = True
            if not has_field(fm, "lastUpdated"):
                fm = set_fm_field(fm, "lastUpdated", "'2026-09-15'")
                changed = True

        if changed:
            path.write_text(f"---\n{fm}\n---\n\n{body}", encoding="utf-8")

    print(f"Unpublished: {unpublished}, cleaned: {cleaned}")


if __name__ == "__main__":
    main()
