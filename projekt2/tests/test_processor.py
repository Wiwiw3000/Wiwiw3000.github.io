import os
import sys
from multiprocessing.shared_memory import SharedMemory

import numpy as np
import pytest

import config
import main
import processor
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


def crash(task):
    os._exit(1)


def save_inputs(directory, count=3):
    directory.mkdir()
    for number in range(count):
        save_image(random_image(), directory / f"{number}.png")
    return find_images(directory)


def test_worker_crash_is_reported(tmp_path, monkeypatch):
    monkeypatch.setattr(processor, "process_strip", crash)
    summary = process_all(save_inputs(tmp_path / "in"), tmp_path / "out", ["gray"], "png",
                          workers=2, io_threads=2, strip_rows=32)
    assert len(summary.failed) == 3 and not summary.saved


def test_ctrl_c_does_not_hang(tmp_path, monkeypatch):
    def interrupted(futures):
        raise KeyboardInterrupt

    monkeypatch.setattr(processor, "as_completed", interrupted)
    with pytest.raises(KeyboardInterrupt):
        process_all(save_inputs(tmp_path / "in"), tmp_path / "out", ["gray", "gauss"], "png",
                    workers=2, io_threads=2, strip_rows=8)


def test_worker_limit():
    with create_process_pool(1000) as executor:
        assert executor._max_workers == config.MAX_WORKERS


def test_program_writes_author_and_times_to_log(tmp_path, monkeypatch):
    save_inputs(tmp_path / "in", count=1)
    log = tmp_path / "test.log"
    monkeypatch.setattr(sys, "argv", ["main.py", "-i", str(tmp_path / "in"), "-o",
                                      str(tmp_path / "out"), "-f", "sepia", "--log", str(log)])
    assert main.main() == 0
    text = log.read_text(encoding="utf-8")
    assert config.AUTHOR_LAST_NAME in text and config.AUTHOR_INDEX in text
    assert "filtrowanie:" in text and "KONIEC" in text


def test_find_images_errors(tmp_path):
    with pytest.raises(FileNotFoundError, match="nie istnieje"):
        find_images(tmp_path / "brak")
    with pytest.raises(FileNotFoundError, match="Brak obrazów"):
        find_images(tmp_path)


def test_output_names_do_not_collide(tmp_path):
    names = {output_path(tmp_path, tmp_path / file, "gray", "jpg") for file in ("a.jpg", "a.png")}
    assert len(names) == 2
