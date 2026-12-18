"""Phase 1 WebP media optimisation and archiving script for enziwa-flow.

Re-encodes and proportionally resizes active WebP images in-place while
protecting shader data, alpha masks, and exact-dimension sprite sheets, and
archives all originals and unreferenced files under ``archive/img/``.
"""

from __future__ import annotations

import argparse
from dataclasses import dataclass
from enum import Enum
import io
import pathlib
import re
import shutil

from PIL import Image

WIDE_MAX_WIDTH = 2400
TALL_MAX_HEIGHT = 1600
HERO_MAX_EDGE = 1600
NOTE_MAX_EDGE = 800
OTHER_MAX_EDGE = 1600
WEBP_QUALITY = 82
WEBP_ALPHA_QUALITY = 95
WEBP_METHOD = 6

UNTOUCHED_FILES = frozenset({"glass-bend.webp", "empty-fg.webp"})
ARCHIVE_EXACT_FILES = frozenset(
    {
        "collection-wall.webp",
        "collection-board.webp",
        "collection-board-plain.webp",
        "bl_00.webp",
    }
)
LOSSLESS_SAME_DIM_FILES = frozenset({"sheet-k8-m.webp", "hero-pattern.webp"})
HERO_FILES = frozenset({"hero-bottle.webp", "hero-sprayer.webp"})
OTHER_ACTIVE_EXACT = frozenset(
    {
        "collection-cap.webp",
        "collection-plaster.webp",
        "collection-plaster-plain.webp",
        "couple-still.webp",
        "about-box-bottle.webp",
        "offer-sabo-silk.webp",
        "offer-sabo-silk-phone.webp",
    }
)
OTHER_ACTIVE_PREFIXES = (
    "glass-label-",
    "scent-bottle-",
    "collection-bottle-",
)


class Bucket(Enum):
    """Encoding and archiving policy bucket for an asset in ``img/``."""

    UNTOUCHED = "untouched"
    ARCHIVE = "archive"
    LOSSLESS_SAME_DIM = "lossless_same_dim"
    REENCODE_SAME_DIM = "reencode_same_dim"
    RESIZE_WIDE_SCENE = "resize_wide_scene"
    RESIZE_TALL_SCENE = "resize_tall_scene"
    RESIZE_HERO = "resize_hero"
    RESIZE_NOTE = "resize_note"
    RESIZE_OTHER = "resize_other"


@dataclass(frozen=True)
class OptimizationReport:
    """Summary metrics from running ``optimize_directory``."""

    processed: int
    modified: int
    skipped_not_smaller: int
    archived_unused: int
    untouched: int
    bytes_before: int
    bytes_after: int


def classify_image(filename: str) -> Bucket:
    """Return the Phase 1 optimisation bucket for a filename in ``img/``.

    Args:
        filename: Basename of the file inside ``img/``.

    Returns:
        The ``Bucket`` governing resize, encoding, and archiving behavior.
    """
    if not filename.endswith(".webp") or filename in UNTOUCHED_FILES:
        return Bucket.UNTOUCHED
    if re.match(r"^sheet-o?b[a-z]\.webp$", filename):
        # Legacy bottle sprite sheets stay until Phase 2 Commit 2 prunes bset().
        return Bucket.UNTOUCHED
    if (
        filename.startswith("tile-")
        or filename in ARCHIVE_EXACT_FILES
        or filename.endswith("-wide.webp")
        or filename.endswith("-wide-depth.webp")
    ):
        return Bucket.ARCHIVE
    if filename in LOSSLESS_SAME_DIM_FILES:
        return Bucket.LOSSLESS_SAME_DIM
    if filename.startswith("sheet-k8-w") or filename == "glass-layers.webp":
        return Bucket.REENCODE_SAME_DIM
    if re.search(r"-(sky|fg)-tall\.webp$", filename):
        return Bucket.RESIZE_TALL_SCENE
    if re.search(r"-(sky|fg)\.webp$", filename):
        return Bucket.RESIZE_WIDE_SCENE
    if filename in HERO_FILES:
        return Bucket.RESIZE_HERO
    if filename in OTHER_ACTIVE_EXACT or filename.startswith(OTHER_ACTIVE_PREFIXES):
        return Bucket.RESIZE_OTHER
    return Bucket.RESIZE_NOTE


def _target_dimensions(width: int, height: int, bucket: Bucket) -> tuple[int, int]:
    """Compute proportional target dimensions for a given bucket."""
    if bucket is Bucket.RESIZE_WIDE_SCENE and width > WIDE_MAX_WIDTH:
        scale = WIDE_MAX_WIDTH / width
        return WIDE_MAX_WIDTH, max(1, round(height * scale))
    if bucket is Bucket.RESIZE_TALL_SCENE and height > TALL_MAX_HEIGHT:
        scale = TALL_MAX_HEIGHT / height
        return max(1, round(width * scale)), TALL_MAX_HEIGHT
    if bucket in (Bucket.RESIZE_HERO, Bucket.RESIZE_NOTE, Bucket.RESIZE_OTHER):
        cap = NOTE_MAX_EDGE if bucket is Bucket.RESIZE_NOTE else (
            HERO_MAX_EDGE if bucket is Bucket.RESIZE_HERO else OTHER_MAX_EDGE
        )
        long_edge = max(width, height)
        if long_edge > cap:
            scale = cap / long_edge
            return max(1, round(width * scale)), max(1, round(height * scale))
    return width, height


def _encode_webp(image: Image.Image, bucket: Bucket) -> bytes:
    """Encode an in-memory Pillow image to WebP bytes per bucket settings."""
    target_w, target_h = _target_dimensions(image.width, image.height, bucket)
    out = image
    if (target_w, target_h) != (image.width, image.height):
        out = image.resize((target_w, target_h), Image.Resampling.LANCZOS)

    buf = io.BytesIO()
    if bucket is Bucket.LOSSLESS_SAME_DIM:
        out.save(buf, format="WEBP", lossless=True, method=WEBP_METHOD)
    else:
        has_alpha = "A" in out.getbands()
        save_kwargs: dict[str, object] = {
            "format": "WEBP",
            "quality": WEBP_QUALITY,
            "method": WEBP_METHOD,
        }
        if has_alpha:
            save_kwargs["alpha_quality"] = WEBP_ALPHA_QUALITY
        out.save(buf, **save_kwargs)
    return buf.getvalue()


def _archive_copy_if_missing(src: pathlib.Path, archive_dir: pathlib.Path) -> None:
    """Copy ``src`` into ``archive_dir`` if an archived original does not yet exist."""
    archive_dir.mkdir(parents=True, exist_ok=True)
    dest = archive_dir / src.name
    if not dest.exists():
        shutil.copy2(src, dest)


def optimize_directory(
    img_dir: pathlib.Path,
    archive_dir: pathlib.Path,
    *,
    dry_run: bool = False,
) -> OptimizationReport:
    """Optimise active WebP files in ``img_dir`` and archive originals/unused files.

    Args:
        img_dir: Directory containing active image assets.
        archive_dir: Directory where original and unused assets are archived.
        dry_run: When True, compute savings without modifying files on disk.

    Returns:
        An ``OptimizationReport`` summarizing file counts and byte totals.
    """
    processed = 0
    modified = 0
    skipped_not_smaller = 0
    archived_unused = 0
    untouched = 0
    bytes_before = 0
    bytes_after = 0

    for path in sorted(img_dir.iterdir()):
        if not path.is_file():
            continue
        size_before = path.stat().st_size
        bytes_before += size_before
        bucket = classify_image(path.name)

        if bucket is Bucket.UNTOUCHED:
            untouched += 1
            bytes_after += size_before
            continue

        if bucket is Bucket.ARCHIVE:
            archived_unused += 1
            if not dry_run:
                archive_dir.mkdir(parents=True, exist_ok=True)
                dest = archive_dir / path.name
                if dest.exists():
                    path.unlink()
                else:
                    shutil.move(str(path), str(dest))
            continue

        processed += 1
        with Image.open(path) as im:
            im.load()
            encoded = _encode_webp(im, bucket)

        if len(encoded) < size_before:
            modified += 1
            bytes_after += len(encoded)
            if not dry_run:
                _archive_copy_if_missing(path, archive_dir)
                path.write_bytes(encoded)
        else:
            skipped_not_smaller += 1
            bytes_after += size_before

    return OptimizationReport(
        processed=processed,
        modified=modified,
        skipped_not_smaller=skipped_not_smaller,
        archived_unused=archived_unused,
        untouched=untouched,
        bytes_before=bytes_before,
        bytes_after=bytes_after,
    )


def main() -> int:
    """CLI entrypoint for Phase 1 WebP image optimisation."""
    parser = argparse.ArgumentParser(description="Optimise enziwa-flow WebP images.")
    parser.add_argument(
        "--img-dir",
        type=pathlib.Path,
        default=pathlib.Path("img"),
        help="Active image directory (default: img)",
    )
    parser.add_argument(
        "--archive-dir",
        type=pathlib.Path,
        default=pathlib.Path("archive/img"),
        help="Archive directory for originals and unused files (default: archive/img)",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Report projected savings without modifying files.",
    )
    args = parser.parse_args()

    report = optimize_directory(args.img_dir, args.archive_dir, dry_run=args.dry_run)
    saved = report.bytes_before - report.bytes_after
    pct = (saved / report.bytes_before * 100.0) if report.bytes_before else 0.0
    mode = "DRY RUN" if args.dry_run else "APPLIED"
    print(
        f"[{mode}] processed={report.processed} modified={report.modified} "
        f"skipped_not_smaller={report.skipped_not_smaller} "
        f"archived_unused={report.archived_unused} untouched={report.untouched}"
    )
    print(
        f"[{mode}] {report.bytes_before / 1024 / 1024:.2f} MB -> "
        f"{report.bytes_after / 1024 / 1024:.2f} MB "
        f"(saved {saved / 1024 / 1024:.2f} MB, -{pct:.1f}%)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
