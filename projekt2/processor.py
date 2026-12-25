import logging
import multiprocessing
import os
import signal
import time
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor, as_completed, wait
from concurrent.futures.process import BrokenProcessPool
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np

from config import MAX_WORKERS
from filters import apply_operation, operation_radius
from image_io import load_image, output_path, save_image
from shared_image import SharedImage

logger = logging.getLogger("projekt2")


@dataclass(frozen=True)
class StripTask:
    input_name: str
    output_name: str
    shape: tuple
    first_row: int
    last_row: int
    operation: str


@dataclass(frozen=True)
class StripResult:
    pid: int
    seconds: float


@dataclass
class Summary:
    saved: list[Path] = field(default_factory=list)
    failed: list[Path] = field(default_factory=list)
    cpu_seconds: float = 0.0


def ignore_interrupt() -> None:
    signal.signal(signal.SIGINT, signal.SIG_IGN)


def create_process_pool(workers: int | None = None) -> ProcessPoolExecutor:
    workers = workers or multiprocessing.cpu_count()
    return ProcessPoolExecutor(
        max_workers=min(workers, MAX_WORKERS),
        mp_context=multiprocessing.get_context("spawn"),
        initializer=ignore_interrupt,
    )


def filter_strip(image: np.ndarray, first_row: int, last_row: int,
                 operation: str) -> np.ndarray:
    margin = operation_radius(operation)
    top = max(0, first_row - margin)
    bottom = min(image.shape[0], last_row + margin)
    result = apply_operation(image[top:bottom].copy(), operation)
    return result[first_row - top:last_row - top]


def process_strip(task: StripTask) -> StripResult:
    start = time.perf_counter()
    with SharedImage(task.shape, task.input_name) as source, \
            SharedImage(task.shape, task.output_name) as target:
        target.array[task.first_row:task.last_row] = filter_strip(
            source.array, task.first_row, task.last_row, task.operation
        )
    return StripResult(os.getpid(), time.perf_counter() - start)


def run_operation(pool: ProcessPoolExecutor, source: SharedImage, target: SharedImage,
                  operation: str, strip_rows: int) -> list[StripResult]:
    height = source.shape[0]
    futures = [
        pool.submit(process_strip, StripTask(
            source.name, target.name, source.shape,
            first_row, min(first_row + strip_rows, height), operation,
        ))
        for first_row in range(0, height, strip_rows)
    ]
    wait(futures)
    return [future.result() for future in futures]


def process_image(pool: ProcessPoolExecutor, path: Path, output_dir: Path,
                  operations: list[str], extension: str,
                  strip_rows: int) -> tuple[list[Path], float]:
    start = time.perf_counter()
    image = load_image(path)
    logger.info("%s | wczytanie: %.3f s | rozmiar: %dx%d",
                path.name, time.perf_counter() - start, image.shape[1], image.shape[0])

    saved, cpu_seconds = [], 0.0
    with SharedImage(image.shape) as source, SharedImage(image.shape) as target:
        source.array[:] = image
        for operation in operations:
            start = time.perf_counter()
            results = run_operation(pool, source, target, operation, strip_rows)
            filter_time = time.perf_counter() - start

            start = time.perf_counter()
            destination = output_path(output_dir, path, operation, extension)
            save_image(target.array.copy(), destination)
            save_time = time.perf_counter() - start

            operation_cpu = sum(result.seconds for result in results)
            cpu_seconds += operation_cpu
            saved.append(destination)
            logger.info(
                "%s | %s | filtrowanie: %.3f s | suma czasu procesów: %.3f s | "
                "zapis: %.3f s | paski: %d | PID: %s",
                path.name, operation, filter_time, operation_cpu, save_time,
                len(results), sorted({result.pid for result in results}),
            )
    return saved, cpu_seconds


def process_all(paths: list[Path], output_dir: Path, operations: list[str],
                extension: str, workers: int | None, io_threads: int,
                strip_rows: int) -> Summary:
    output_dir.mkdir(parents=True, exist_ok=True)
    summary = Summary()

    with create_process_pool(workers) as pool, \
            ThreadPoolExecutor(io_threads, thread_name_prefix="IO") as threads:
        futures = {
            threads.submit(process_image, pool, path, output_dir,
                           operations, extension, strip_rows): path
            for path in paths
        }
        try:
            for future in as_completed(futures):
                path = futures[future]
                try:
                    saved, cpu_seconds = future.result()
                except BrokenProcessPool:
                    logger.error("%s | proces roboczy został nagle zakończony "
                                 "(np. brak pamięci RAM)", path.name)
                    summary.failed.append(path)
                except Exception as error:
                    logger.error("%s | %s: %s", path.name, type(error).__name__, error)
                    summary.failed.append(path)
                else:
                    summary.saved.extend(saved)
                    summary.cpu_seconds += cpu_seconds
        except KeyboardInterrupt:
            threads.shutdown(wait=False, cancel_futures=True)
            pool.shutdown(wait=False)
            raise
    return summary
