import numpy as np
import pytest

from filters import (FILTERS, GAUSS_RADIUS, apply_operation, convolve, gaussian_kernel,
                     operation_radius, parse_operation)


def solid(color, size=(20, 30)):
    return np.full((*size, 3), color, dtype=np.uint8)


def test_convolve_matches_naive_loops():
    rng = np.random.default_rng(1)
    image = rng.integers(0, 256, (6, 7, 3)).astype(np.uint8)
    kernel = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
    expected = np.zeros(image.shape)
    for y in range(6):
        for x in range(7):
            for i in range(-1, 2):
                for j in range(-1, 2):
                    pixel = image[np.clip(y - i, 0, 5), np.clip(x - j, 0, 6)]
                    expected[y, x] += kernel[i + 1, j + 1] * pixel.astype(float)
    assert np.allclose(convolve(image, kernel), expected)


def test_convolve_rejects_even_kernel():
    with pytest.raises(ValueError):
        convolve(solid(0), np.ones((2, 2)))


def test_gaussian_kernel_sums_to_one():
    assert gaussian_kernel(2.0, 6).sum() == pytest.approx(1.0)


def test_grayscale_known_value():
    assert (apply_operation(solid([255, 0, 0]), "gray") == 76).all()


def test_sepia_known_value_and_clipping():
    assert apply_operation(solid([100, 100, 100]), "sepia")[0, 0].tolist() == [135, 120, 94]
    assert apply_operation(solid([255, 255, 255]), "sepia")[0, 0].tolist() == [255, 255, 239]


def test_blur_keeps_solid_color():
    assert (apply_operation(solid(123), "gauss") == 123).all()


@pytest.mark.parametrize("name", ["sobel", "laplace"])
def test_edge_filters(name):
    assert (apply_operation(solid(90), name) == 0).all()
    image = solid(0)
    image[:, 15:] = 255
    result = apply_operation(image, name)
    assert (result[:, 14:16] == 255).all()
    assert (result[:, :14] == 0).all() and (result[:, 16:] == 0).all()


@pytest.mark.parametrize("name", FILTERS)
def test_filter_keeps_shape_type_and_input(name):
    image = np.random.default_rng(2).integers(0, 256, (15, 9, 3), dtype=np.uint8)
    original = image.copy()
    result = apply_operation(image, name)
    assert result.shape == image.shape and result.dtype == np.uint8
    assert np.array_equal(image, original)


def test_boost_multiplies_and_clips():
    assert (apply_operation(solid(10), "boost") == 40).all()
    assert (apply_operation(solid(100), "boost") == 255).all()


def test_operation_parsing():
    assert operation_radius("gray+gauss+sobel") == GAUSS_RADIUS + 1
    with pytest.raises(ValueError, match="Nieznany filtr"):
        parse_operation("gray+brak")
