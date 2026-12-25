"""Konfiguracja logowania do pliku i na konsolę.

Do pliku pisze tylko proces główny. Procesy robocze zwracają swoje czasy
jako wynik, więc nie ma wyścigu o plik logu.
"""
import logging
import multiprocessing
import platform
from pathlib import Path

import config

logger = logging.getLogger("projekt2")


def setup_logging(log_file: Path) -> None:
    log_file.parent.mkdir(parents=True, exist_ok=True)
    formatter = logging.Formatter(
        "%(asctime)s | %(levelname)s | %(threadName)s | %(message)s"
    )
    logger.setLevel(logging.INFO)
    for handler in (logging.FileHandler(log_file, encoding="utf-8"),
                    logging.StreamHandler()):
        handler.setFormatter(formatter)
        logger.addHandler(handler)


def log_header() -> None:
    """Zapisuje dane autora i informacje o komputerze."""
    logger.info("=" * 70)
    logger.info("Autor: %s %s | nr indeksu: %s", config.AUTHOR_FIRST_NAME,
                config.AUTHOR_LAST_NAME, config.AUTHOR_INDEX)
    if not config.AUTHOR_INDEX.isdigit():
        logger.warning("Uzupełnij numer indeksu w pliku config.py!")
    logger.info("System: %s | Python %s | rdzenie logiczne: %d", platform.system(),
                platform.python_version(), multiprocessing.cpu_count())
