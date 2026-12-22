"""Tests for tools/optimize_images.py."""

from __future__ import annotations

import hashlib
import pathlib
import random
import sys
import tempfile
import unittest

from PIL import Image

REPO_ROOT = pathlib.Path(__file__).resolve().parents[1]
if str(REPO_ROOT / "tools") not in sys.path:
    sys.path.insert(0, str(REPO_ROOT / "tools"))

from optimize_images import Bucket, classify_image, optimize_directory  # noqa: E402


def _make_noisy_webp(
    path: pathlib.Path,
    size: tuple[int, int],
    mode: str = "RGB",
    lossless: bool = True,
) -> bytes:
    """Create a fast deterministic high-entropy WebP image."""
    width, height = size
    channels = 4 if mode == "RGBA" else 3
    rng = random.Random(42)
    raw = rng.randbytes(width * height * channels)
    im = Image.frombytes(mode, (width, height), raw)
    im.save(path, format="WEBP", lossless=lossless, quality=100)
    return path.read_bytes()


class TestOptimizeImages(unittest.TestCase):
    """Verify public behavior of the Phase 1 image optimisation script."""

    def test_classify_image_assigns_expected_buckets(self) -> None:
        self.assertEqual(classify_image("glass-bend.webp"), Bucket.UNTOUCHED)
        self.assertEqual(classify_image("empty-fg.webp"), Bucket.UNTOUCHED)
        self.assertEqual(classify_image("couple-breath.webm"), Bucket.UNTOUCHED)
        self.assertEqual(classify_image("sheet-bd.webp"), Bucket.UNTOUCHED)
        self.assertEqual(classify_image("sheet-obs.webp"), Bucket.UNTOUCHED)

        self.assertEqual(classify_image("tile-omeya-dew.webp"), Bucket.ARCHIVE)
        self.assertEqual(classify_image("collection-wall.webp"), Bucket.ARCHIVE)
        self.assertEqual(classify_image("collection-board.webp"), Bucket.ARCHIVE)
        self.assertEqual(classify_image("collection-board-plain.webp"), Bucket.ARCHIVE)
        self.assertEqual(classify_image("bl_00.webp"), Bucket.ARCHIVE)
        self.assertEqual(classify_image("neroli-wide.webp"), Bucket.ARCHIVE)
        self.assertEqual(classify_image("neroli-wide-depth.webp"), Bucket.ARCHIVE)

        self.assertEqual(classify_image("sheet-k8-m.webp"), Bucket.LOSSLESS_SAME_DIM)
        self.assertEqual(classify_image("hero-pattern.webp"), Bucket.LOSSLESS_SAME_DIM)

        self.assertEqual(classify_image("sheet-k8-w0.webp"), Bucket.REENCODE_SAME_DIM)
        self.assertEqual(classify_image("glass-layers.webp"), Bucket.REENCODE_SAME_DIM)

        self.assertEqual(classify_image("tamu-orchard-sky.webp"), Bucket.RESIZE_WIDE_SCENE)
        self.assertEqual(classify_image("tamu-orchard-fg.webp"), Bucket.RESIZE_WIDE_SCENE)
        self.assertEqual(classify_image("tamu-orchard-sky-tall.webp"), Bucket.RESIZE_TALL_SCENE)
        self.assertEqual(classify_image("omeya-dew-fg-tall.webp"), Bucket.RESIZE_TALL_SCENE)

        self.assertEqual(classify_image("hero-bottle.webp"), Bucket.RESIZE_HERO)
        self.assertEqual(classify_image("hero-sprayer.webp"), Bucket.RESIZE_HERO)

        self.assertEqual(classify_image("bergamot.webp"), Bucket.RESIZE_NOTE)
        self.assertEqual(classify_image("bergamot-depth.webp"), Bucket.RESIZE_NOTE)

        self.assertEqual(classify_image("glass-label-omeya-dew.webp"), Bucket.UNTOUCHED)
        self.assertEqual(classify_image("collection-plaster.webp"), Bucket.UNTOUCHED)
        self.assertEqual(classify_image("about-box-bottle.webp"), Bucket.UNTOUCHED)
        self.assertEqual(classify_image("hero-sprayer-mobile.webp"), Bucket.UNTOUCHED)
        self.assertEqual(classify_image("hero-pattern-mobile.webp"), Bucket.UNTOUCHED)
        self.assertEqual(classify_image("quiz-bottle-caps.webp"), Bucket.UNTOUCHED)
        self.assertEqual(classify_image("quiz-pattern.webp"), Bucket.UNTOUCHED)

    def test_optimize_directory_resizes_archives_and_protects_untouched(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            img_dir = root / "img"
            archive_dir = root / "archive" / "img"
            img_dir.mkdir(parents=True)

            # Untouched shader data: bytes must remain identical and not archived
            glass_bend_bytes = _make_noisy_webp(img_dir / "glass-bend.webp", (64, 48), "RGB")
            glass_bend_sha = hashlib.sha256(glass_bend_bytes).hexdigest()

            # Unreferenced file: moved to archive, removed from img/
            tile_bytes = _make_noisy_webp(img_dir / "tile-omeya-dew.webp", (64, 64), "RGB")

            # Wide scene > 2400w: resized proportionally to 2400w, original archived
            sky_orig = _make_noisy_webp(img_dir / "tamu-orchard-sky.webp", (3000, 1500), "RGB")
            fg_orig = _make_noisy_webp(img_dir / "tamu-orchard-fg.webp", (3000, 1500), "RGBA")

            # Tall scene > 1600h: resized proportionally to 1600h
            _make_noisy_webp(img_dir / "tamu-orchard-sky-tall.webp", (1000, 2000), "RGB")

            # Note > 600px: resized proportionally to 600px long edge
            _make_noisy_webp(img_dir / "bergamot.webp", (1000, 500), "RGBA")

            # Same-dim re-encode: dimensions must NOT change
            _make_noisy_webp(img_dir / "glass-layers.webp", (200, 80), "RGB")

            report = optimize_directory(img_dir, archive_dir)

            # glass-bend untouched
            self.assertEqual(
                hashlib.sha256((img_dir / "glass-bend.webp").read_bytes()).hexdigest(),
                glass_bend_sha,
            )
            self.assertFalse((archive_dir / "glass-bend.webp").exists())

            # unreferenced tile archived & removed from active img/
            self.assertFalse((img_dir / "tile-omeya-dew.webp").exists())
            self.assertEqual((archive_dir / "tile-omeya-dew.webp").read_bytes(), tile_bytes)

            # wide sky + fg resized to exact same proportional dims & originals archived
            with Image.open(img_dir / "tamu-orchard-sky.webp") as im:
                self.assertEqual(im.size, (2400, 1200))
            with Image.open(img_dir / "tamu-orchard-fg.webp") as im:
                self.assertEqual(im.size, (2400, 1200))
            self.assertEqual((archive_dir / "tamu-orchard-sky.webp").read_bytes(), sky_orig)
            self.assertEqual((archive_dir / "tamu-orchard-fg.webp").read_bytes(), fg_orig)

            # tall sky resized to 800x1600
            with Image.open(img_dir / "tamu-orchard-sky-tall.webp") as im:
                self.assertEqual(im.size, (800, 1600))

            # note resized to 600x300
            with Image.open(img_dir / "bergamot.webp") as im:
                self.assertEqual(im.size, (600, 300))

            # glass-layers kept exact 200x80 dims
            with Image.open(img_dir / "glass-layers.webp") as im:
                self.assertEqual(im.size, (200, 80))

            self.assertGreater(report.bytes_before, report.bytes_after)
            self.assertEqual(report.archived_unused, 1)

    def test_rerun_encodes_from_archived_original_without_overwriting_it(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            img_dir = root / "img"
            archive_dir = root / "archive" / "img"
            img_dir.mkdir(parents=True)

            orig = _make_noisy_webp(img_dir / "bergamot.webp", (1000, 500), "RGBA")
            optimize_directory(img_dir, archive_dir)
            first_pass = (img_dir / "bergamot.webp").read_bytes()

            # Corrupt/shrink active copy; re-run must regenerate identically from archive
            (img_dir / "bergamot.webp").write_bytes(b"stub")
            optimize_directory(img_dir, archive_dir)

            self.assertEqual((archive_dir / "bergamot.webp").read_bytes(), orig)
            self.assertEqual((img_dir / "bergamot.webp").read_bytes(), first_pass)


if __name__ == "__main__":
    unittest.main()
