"""Operacje wejścia/wyjścia: szukanie, wczytywanie i zapis obrazów.

Pillow służy tu wyłącznie do dekodowania i kodowania plików.
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps

from config import IMAGE_EXTENSIONS


def find_images(directory: Path) -> list[Path]:
    """Zwraca posortowaną listę obrazów z katalogu."""
    if not directory.is_dir():
        raise FileNotFoundError(f"Katalog '{directory}' nie istnieje")
    images = sorted(
        path for path in directory.iterdir()
        if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS
    )
    if not images:
        raise FileNotFoundError(f"Brak obrazów w katalogu '{directory}'")
    return images


def load_image(path: Path) -> np.ndarray:
    """Wczytuje obraz jako tablicę RGB uint8."""
    with Image.open(path) as image:
        # Zdjęcia z telefonu mają obrót zapisany w metadanych EXIF
        return np.array(ImageOps.exif_transpose(image).convert("RGB"))


def save_image(array: np.ndarray, path: Path) -> None:
    Image.fromarray(array).save(path, quality=95)


def output_path(directory: Path, source: Path, operation: str, extension: str) -> Path:
    """Np. kot.jpg + gray+sobel -> kot_jpg_gray-sobel.png

    Rozszerzenie źródła jest w nazwie, aby kot.jpg i kot.png się nie nadpisały.
    """
    source_type = source.suffix.lstrip(".").lower()
    name = f"{source.stem}_{source_type}_{operation.replace('+', '-')}.{extension}"
    return directory / name


def generate_demo_images(directory: Path, count: int = 4,
                         height: int = 2000, width: int = 3000) -> None:
    """Tworzy przykładowe duże obrazy: gradient, koła i lekki szum."""
    directory.mkdir(parents=True, exist_ok=True)
    y, x = np.mgrid[0:height, 0:width]
    for number in range(1, count + 1):
        rng = np.random.default_rng(seed=number)
        image = np.stack([
            255 * x / width, 255 * y / height, np.full((height, width), 60 * number % 256),
        ], axis=-1)
        for _ in range(12):
            center_y, center_x = rng.integers(0, height), rng.integers(0, width)
            radius = rng.integers(height // 20, height // 5)
            circle = (y - center_y) ** 2 + (x - center_x) ** 2 < radius ** 2
            image[circle] = rng.integers(0, 256, size=3)
        image += rng.normal(0, 6, size=image.shape)
        save_image(np.clip(image, 0, 255).astype(np.uint8), directory / f"demo_{number}.jpg")
