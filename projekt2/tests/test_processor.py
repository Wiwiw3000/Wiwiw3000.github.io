from multiprocessing.shared_memory import SharedMemory

import numpy as np
import pytest

from filters import apply_operation
from image_io import find_images, load_image, output_path, save_image
from processor import create_process_pool, process_all, run_operation
from shared_image import SharedImage


@pytest.fixture(scope="module")
def pool():
    with create_process_pool(2) as executor:
        yield executor


def random_image(height=100, width=40):
    return np.random.default_rng(3).integers(0, 256, (height, width, 3), dtype=np.uint8)


@pytest.mark.parametrize("operation", ["gray", "gauss", "gray+gauss+sobel", "sharpen+laplace"])
@pytest.mark.parametrize("strip_rows", [3, 17, 1000])
def test_parallel_result_equals_sequential(pool, operation, strip_rows):
    image = random_image()
    with SharedImage(image.shape) as source, SharedImage(image.shape) as target:
        source.array[:] = image
        run_operation(pool, source, target, operation, strip_rows)
        assert np.array_equal(target.array, apply_operation(image, operation))


def test_worker_exception_returns_to_main_process(pool):
    with SharedImage((10, 10, 3)) as source, SharedImage((10, 10, 3)) as target:
        with pytest.raises(ValueError, match="Nieznany filtr"):
            run_operation(pool, source, target, "brak", 5)


def test_shared_memory_is_released_after_error():
    with pytest.raises(RuntimeError):
        with SharedImage((4, 4, 3)) as image:
            name = image.name
            raise RuntimeError
    with pytest.raises(FileNotFoundError):
        SharedMemory(name=name)


def test_corrupted_file_does_not_stop_others(tmp_path):
    source, output = tmp_path / "in", tmp_path / "out"
    source.mkdir()
    image = random_image()
    save_image(image, source / "dobry.png")
    (source / "zly.png").write_bytes(b"to nie jest obraz")

    summary = process_all(find_images(source), output, ["sepia"], "png",
                          workers=2, io_threads=2, strip_rows=32)

    assert [path.name for path in summary.failed] == ["zly.png"]
    assert [path.name for path in summary.saved] == ["dobry_png_sepia.png"]
    assert np.array_equal(load_image(summary.saved[0]), apply_operation(image, "sepia"))


def test_find_images_errors(tmp_path):
    with pytest.raises(FileNotFoundError, match="nie istnieje"):
        find_images(tmp_path / "brak")
    with pytest.raises(FileNotFoundError, match="Brak obrazów"):
        find_images(tmp_path)


def test_output_names_do_not_collide(tmp_path):
    names = {output_path(tmp_path, tmp_path / file, "gray", "jpg") for file in ("a.jpg", "a.png")}
    assert len(names) == 2
