"""Porównanie: jeden proces vs pula z pickle vs pula z pamięcią współdzieloną."""
import time

import numpy as np

import config
from filters import apply_operation
from logger_setup import log_header, logger, setup_logging
from processor import create_process_pool, filter_strip, run_operation
from shared_image import SharedImage

HEIGHT, WIDTH = 3000, 4000
REPEATS = 3
OPERATIONS = ["gray", "gray+gauss+sobel"]  # filtr lekki i ciężki


def run_with_pickle(pool, image: np.ndarray, operation: str) -> np.ndarray:
    """Cały pasek pikseli jest serializowany w obie strony."""
    futures = []
    for first in range(0, HEIGHT, config.STRIP_ROWS):
        last = min(first + config.STRIP_ROWS, HEIGHT)
        # Margines 16 wierszy wystarcza dla obu testowanych operacji
        top, bottom = max(0, first - 16), min(HEIGHT, last + 16)
        futures.append(pool.submit(
            filter_strip, image[top:bottom], first - top, last - top, operation
        ))
    return np.concatenate([future.result() for future in futures])


def run_with_shared_memory(pool, image: np.ndarray, operation: str) -> np.ndarray:
    """Do procesu trafia tylko nazwa bloku pamięci i numery wierszy."""
    with SharedImage(image.shape) as source, SharedImage(image.shape) as target:
        source.array[:] = image
        run_operation(pool, source, target, operation, config.STRIP_ROWS)
        return target.array.copy()


def measure(function, *args) -> tuple[float, np.ndarray]:
    """Zwraca najlepszy czas z kilku powtórzeń i wynik funkcji."""
    times = []
    for _ in range(REPEATS):
        start = time.perf_counter()
        result = function(*args)
        times.append(time.perf_counter() - start)
    return min(times), result


def main() -> None:
    setup_logging(config.LOG_FILE)
    log_header()
    logger.info("BENCHMARK | obraz %dx%d", WIDTH, HEIGHT)
    image = np.random.default_rng(0).integers(0, 256, (HEIGHT, WIDTH, 3), dtype=np.uint8)

    with create_process_pool() as pool:
        run_with_shared_memory(pool, image, "gray")  # rozgrzewka: start procesów
        for operation in OPERATIONS:
            base_time, expected = measure(apply_operation, image, operation)
            logger.info("%s | jeden proces: %.3f s", operation, base_time)
            for label, function in (("pula + pickle", run_with_pickle),
                                    ("pula + SharedMemory", run_with_shared_memory)):
                seconds, result = measure(function, pool, image, operation)
                if not np.array_equal(result, expected):
                    raise RuntimeError(f"Wynik metody '{label}' różni się od wzorca")
                logger.info("%s | %s: %.3f s | przyspieszenie: %.2fx",
                            operation, label, seconds, base_time / seconds)


if __name__ == "__main__":
    main()
