from pathlib import Path

AUTHOR_FIRST_NAME = "Sergiy"
AUTHOR_LAST_NAME = "Danylyuk"
AUTHOR_INDEX = "UZUPELNIJ"

INPUT_DIR = Path("input")
OUTPUT_DIR = Path("output")
LOG_FILE = Path("logs/processing.log")

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".tif", ".tiff", ".webp"}

DEFAULT_OPERATIONS = ["gray", "sepia", "gauss", "sharpen", "gray+gauss+sobel+boost"]

MAX_WORKERS = 61
IO_THREADS = 2
STRIP_ROWS = 256
