import argparse
import sys
import time
from pathlib import Path

import config
from filters import FILTERS, parse_operation
from image_io import find_images, generate_demo_images
from logger_setup import log_header, logger, setup_logging
from processor import process_all


def positive_int(text: str) -> int:
    value = int(text)
    if value < 1:
        raise argparse.ArgumentTypeError("wartość musi być większa od zera")
    return value


def operation_name(text: str) -> str:
    try:
        parse_operation(text)
    except ValueError as error:
        raise argparse.ArgumentTypeError(str(error))
    return text


def parse_arguments() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Równoległe filtrowanie obrazów (ProcessPoolExecutor + SharedMemory)")
    parser.add_argument("-i", "--input", type=Path, default=config.INPUT_DIR,
                        help="katalog z obrazami")
    parser.add_argument("-o", "--output", type=Path, default=config.OUTPUT_DIR,
                        help="katalog na wyniki")
    parser.add_argument("-f", "--filters", nargs="+", type=operation_name,
                        default=config.DEFAULT_OPERATIONS, metavar="FILTR",
                        help=f"filtry: {', '.join(FILTERS)}; łączenie znakiem +, "
                             "np. gray+gauss+sobel")
    parser.add_argument("-w", "--workers", type=positive_int,
                        help="liczba procesów (domyślnie liczba rdzeni)")
    parser.add_argument("--io-threads", type=positive_int, default=config.IO_THREADS,
                        help="liczba wątków do odczytu i zapisu plików")
    parser.add_argument("--strip-rows", type=positive_int, default=config.STRIP_ROWS,
                        help="liczba wierszy obrazu w jednym zadaniu")
    parser.add_argument("--format", choices=["jpg", "png"], default="jpg",
                        help="format plików wynikowych")
    parser.add_argument("--log", type=Path, default=config.LOG_FILE, help="plik logu")
    parser.add_argument("--demo", action="store_true",
                        help="najpierw wygeneruj przykładowe obrazy w katalogu wejściowym")
    return parser.parse_args()


def needs_demo_images(args: argparse.Namespace) -> bool:
    if args.demo:
        return True
    if args.input != config.INPUT_DIR:
        return False
    return not args.input.exists() or not any(args.input.iterdir())


def main() -> int:
    args = parse_arguments()
    try:
        setup_logging(args.log)
        log_header()
        if needs_demo_images(args):
            logger.info("Generowanie przykładowych obrazów w katalogu %s", args.input)
            generate_demo_images(args.input)
        paths = find_images(args.input)
        logger.info("Obrazy: %d | operacje: %s", len(paths), ", ".join(args.filters))

        start = time.perf_counter()
        summary = process_all(paths, args.output, args.filters, args.format,
                              args.workers, args.io_threads, args.strip_rows)
        total = time.perf_counter() - start
    except OSError as error:
        logger.error("%s", error)
        return 1
    except KeyboardInterrupt:
        logger.warning("Przerwano przez użytkownika")
        return 130

    logger.info("KONIEC | zapisane pliki: %d | obrazy z błędem: %d | czas całkowity: %.3f s | "
                "suma czasu procesów: %.3f s",
                len(summary.saved), len(summary.failed), total, summary.cpu_seconds)
    return 1 if summary.failed else 0


if __name__ == "__main__":
    sys.exit(main())
