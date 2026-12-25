"""Filtry obrazu napisane w czystym NumPy (bez OpenCV i bez filtrów z Pillow).

Każdy filtr przyjmuje i zwraca tablicę uint8 o kształcie (wysokość, szerokość, 3).
"""
from dataclasses import dataclass
from typing import Callable

import numpy as np

GAUSS_SIGMA = 2.0
GAUSS_RADIUS = 6  # 3 * sigma obejmuje ponad 99% krzywej Gaussa

SOBEL_X = np.array([[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]])
SOBEL_Y = SOBEL_X.T
LAPLACE = np.array([[0, 1, 0], [1, -4, 1], [0, 1, 0]])
SHARPEN = np.array([[0, -1, 0], [-1, 5, -1], [0, -1, 0]])


def to_uint8(data: np.ndarray) -> np.ndarray:
    """Zaokrągla wynik i przycina go do zakresu 0-255."""
    return np.clip(np.rint(data), 0, 255).astype(np.uint8)


def convolve(image: np.ndarray, kernel: np.ndarray) -> np.ndarray:
    """Splot 2D. Zwraca float32, bo wynik może wyjść poza zakres 0-255.

    Zamiast pętli po milionach pikseli jest pętla po kilku wagach jądra:
    cały obraz jest przesuwany, mnożony przez wagę i dodawany do wyniku.
    Piksele poza obrazem są kopią najbliższego piksela z brzegu.
    """
    kernel_h, kernel_w = kernel.shape
    if kernel_h % 2 == 0 or kernel_w % 2 == 0:
        raise ValueError("Jądro splotu musi mieć nieparzyste wymiary")

    height, width = image.shape[:2]
    pad_h, pad_w = kernel_h // 2, kernel_w // 2
    padded = np.pad(
        image, ((pad_h, pad_h), (pad_w, pad_w), (0, 0)), mode="edge"
    ).astype(np.float32)

    result = np.zeros(image.shape, dtype=np.float32)
    flipped = kernel[::-1, ::-1]  # splot (w odróżnieniu od korelacji) odwraca jądro
    for row in range(kernel_h):
        for col in range(kernel_w):
            weight = float(flipped[row, col])
            if weight != 0:
                result += weight * padded[row:row + height, col:col + width]
    return result


def gaussian_kernel(sigma: float, radius: int) -> np.ndarray:
    """Jednowymiarowe jądro Gaussa (1 wiersz) o sumie wag równej 1."""
    x = np.arange(-radius, radius + 1)
    weights = np.exp(-(x ** 2) / (2 * sigma ** 2))
    return (weights / weights.sum()).reshape(1, -1)


def grayscale(image: np.ndarray) -> np.ndarray:
    """Skala szarości: średnia ważona według czułości oka (norma BT.601)."""
    rgb = image.astype(np.float32)
    gray = 0.299 * rgb[..., 0] + 0.587 * rgb[..., 1] + 0.114 * rgb[..., 2]
    return to_uint8(np.stack([gray, gray, gray], axis=-1))


def sepia(image: np.ndarray) -> np.ndarray:
    """Sepia: każdy nowy kanał to kombinacja liniowa starych kanałów R, G, B."""
    rgb = image.astype(np.float32)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    return to_uint8(np.stack([
        0.393 * r + 0.769 * g + 0.189 * b,
        0.349 * r + 0.686 * g + 0.168 * b,
        0.272 * r + 0.534 * g + 0.131 * b,
    ], axis=-1))


def gaussian_blur(image: np.ndarray) -> np.ndarray:
    """Rozmycie Gaussa jako dwa sploty 1D (poziomy i pionowy).

    Jądro Gaussa jest separowalne: 13 + 13 mnożeń na piksel zamiast 13 * 13.
    """
    kernel = gaussian_kernel(GAUSS_SIGMA, GAUSS_RADIUS)
    return to_uint8(convolve(convolve(image, kernel), kernel.T))


def sobel(image: np.ndarray) -> np.ndarray:
    """Wykrywanie krawędzi Sobela: długość wektora gradientu."""
    return to_uint8(np.hypot(convolve(image, SOBEL_X), convolve(image, SOBEL_Y)))


def laplace(image: np.ndarray) -> np.ndarray:
    """Wykrywanie krawędzi za pomocą drugiej pochodnej."""
    return to_uint8(np.abs(convolve(image, LAPLACE)))


def sharpen(image: np.ndarray) -> np.ndarray:
    """Wyostrzanie obrazu."""
    return to_uint8(convolve(image, SHARPEN))


@dataclass(frozen=True)
class Filter:
    function: Callable[[np.ndarray], np.ndarray]
    radius: int  # ile sąsiednich wierszy potrzebuje filtr


# Aby dodać nowy filtr, wystarczy napisać funkcję i dopisać ją tutaj
FILTERS = {
    "gray": Filter(grayscale, 0),
    "sepia": Filter(sepia, 0),
    "gauss": Filter(gaussian_blur, GAUSS_RADIUS),
    "sobel": Filter(sobel, 1),
    "laplace": Filter(laplace, 1),
    "sharpen": Filter(sharpen, 1),
}


def parse_operation(operation: str) -> list[Filter]:
    """Zamienia tekst, np. "gray+gauss+sobel", na listę filtrów."""
    names = operation.split("+")
    unknown = [name for name in names if name not in FILTERS]
    if unknown:
        raise ValueError(
            f"Nieznany filtr {unknown} w operacji '{operation}'. "
            f"Dostępne: {', '.join(FILTERS)}"
        )
    return [FILTERS[name] for name in names]


def apply_operation(image: np.ndarray, operation: str) -> np.ndarray:
    """Wykonuje po kolei wszystkie filtry operacji."""
    for item in parse_operation(operation):
        image = item.function(image)
    return image


def operation_radius(operation: str) -> int:
    """Łączny promień operacji, czyli margines potrzebny przy podziale na paski."""
    return sum(item.radius for item in parse_operation(operation))
