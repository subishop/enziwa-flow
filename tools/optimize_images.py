"""Phase 1 WebP media optimisation and archiving script for enziwa-flow.

Re-encodes and proportionally resizes active Phase 1 WebP images in-place while
protecting shader data, alpha masks, and exact-dimension sprite sheets, and
archives all originals and unreferenced files under ``archive/img/``.
Re-runs always read from the archived original when present so quality or size
tweaks never compound lossy compression.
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

WEBP_QUALITY = 82
WEBP_ALPHA_QUALITY = 80
WEBP_METHOD = 6

UNTOUCHED_EXACT = frozenset(
    {
        "glass-bend.webp",
        "empty-fg.webp",
        "collection-cap.webp",
        "collection-plaster.webp",
        "collection-plaster-plain.webp",
        "couple-still.webp",
        "about-box-bottle.webp",
        "offer-sabo-silk.webp",
        "offer-sabo-silk-phone.webp",
        "hero-sprayer-mobile.webp",
        "hero-pattern-mobile.webp",
    }
)
UNTOUCHED_PREFIXES = (
    "glass-label-",
    "scent-bottle-",
    "collection-bottle-",
    "quiz-",
)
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


@dataclass(frozen=True)
class _EncodePolicy:
    """Resize and WebP encoding parameters for an active bucket."""

    max_width: int | None = None
    max_height: int | None = None
    max_edge: int | None = None
    lossless: bool = False


ENCODE_POLICIES: dict[Bucket, _EncodePolicy] = {
    Bucket.LOSSLESS_SAME_DIM: _EncodePolicy(lossless=True),
    Bucket.REENCODE_SAME_DIM: _EncodePolicy(),
    Bucket.RESIZE_WIDE_SCENE: _EncodePolicy(max_width=2400),
    Bucket.RESIZE_TALL_SCENE: _EncodePolicy(max_height=1600),
    Bucket.RESIZE_HERO: _EncodePolicy(max_edge=1600),
    Bucket.RESIZE_NOTE: _EncodePolicy(max_edge=600),
}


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
    if (
        not filename.endswith(".webp")
        or filename in UNTOUCHED_EXACT
        or filename.startswith(UNTOUCHED_PREFIXES)
        or re.match(r"^sheet-o?b[a-z]\.webp$", filename)
    ):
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
    return Bucket.RESIZE_NOTE


def _target_dimensions(width: int, height: int, policy: _EncodePolicy) -> tuple[int, int]:
    """Compute proportional target dimensions for an encoding policy."""
    scale = 1.0
    if policy.max_width is not None and width > policy.max_width:
        scale = min(scale, policy.max_width / width)
    if policy.max_height is not None and height > policy.max_height:
        scale = min(scale, policy.max_height / height)
    if policy.max_edge is not None and max(width, height) > policy.max_edge:
        scale = min(scale, policy.max_edge / max(width, height))
    if scale >= 1.0:
        return width, height
    return max(1, round(width * scale)), max(1, round(height * scale))


def _encode_webp(image: Image.Image, policy: _EncodePolicy) -> bytes:
    """Encode an in-memory Pillow image to WebP bytes per policy settings."""
    target_w, target_h = _target_dimensions(image.width, image.height, policy)
    out = image
    if (target_w, target_h) != (image.width, image.height):
        out = image.resize((target_w, target_h), Image.Resampling.LANCZOS)

    buf = io.BytesIO()
    if policy.lossless:
        out.save(buf, format="WEBP", lossless=True, method=WEBP_METHOD)
    else:
        save_kwargs: dict[str, object] = {
            "format": "WEBP",
            "quality": WEBP_QUALITY,
            "method": WEBP_METHOD,
        }
        if "A" in out.getbands():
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

    When an original already exists under ``archive_dir``, encoding reads from
    that archived original so quality or dimension tweaks can be re-run cleanly.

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
        bucket = classify_image(path.name)
        archived_src = archive_dir / path.name
        source_path = archived_src if archived_src.exists() else path
        size_before = source_path.stat().st_size
        bytes_before += size_before

        if bucket is Bucket.UNTOUCHED:
            untouched += 1
            bytes_after += size_before
            continue

        if bucket is Bucket.ARCHIVE:
            archived_unused += 1
            if not dry_run:
                archive_dir.mkdir(parents=True, exist_ok=True)
                if archived_src.exists():
                    path.unlink()
                else:
                    shutil.move(str(path), str(archived_src))
            continue

        processed += 1
        policy = ENCODE_POLICIES[bucket]
        with Image.open(source_path) as im:
            im.load()
            encoded = _encode_webp(im, policy)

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
