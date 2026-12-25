"""Dane autora i stałe konfiguracyjne projektu."""
from pathlib import Path

AUTHOR_FIRST_NAME = "Sergiy"
AUTHOR_LAST_NAME = "Danylyuk"
AUTHOR_INDEX = "UZUPELNIJ"  # <- tutaj wpisz numer indeksu

INPUT_DIR = Path("input")
OUTPUT_DIR = Path("output")
LOG_FILE = Path("logs/processing.log")

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".tif", ".tiff", ".webp"}

# Operacja "a+b+c" oznacza łańcuch filtrów wykonywanych po kolei
DEFAULT_OPERATIONS = ["gray", "sepia", "gauss", "gray+gauss+sobel"]

IO_THREADS = 2      # tyle obrazów jest jednocześnie w pamięci
STRIP_ROWS = 256    # wysokość paska = jedno zadanie dla procesu (odpowiednik chunksize)
