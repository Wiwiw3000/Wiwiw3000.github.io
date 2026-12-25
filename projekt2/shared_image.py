"""Obraz umieszczony w pamięci współdzielonej (multiprocessing.shared_memory)."""
from multiprocessing.shared_memory import SharedMemory

import numpy as np


class SharedImage:
    """Tablica uint8 widoczna jednocześnie w wielu procesach.

    Między procesami przesyłana jest tylko nazwa bloku i kształt tablicy,
    a nie same piksele - dzięki temu pickle nie kopiuje megabajtów danych.

    Używać z instrukcją with. Proces, który utworzył blok, usuwa go z systemu,
    pozostałe procesy tylko się od niego odłączają.
    """

    def __init__(self, shape: tuple, name: str | None = None):
        self.shape = tuple(shape)
        self._owner = name is None
        if self._owner:
            size = int(np.prod(self.shape))
            self._memory = SharedMemory(create=True, size=size)
        else:
            self._memory = SharedMemory(name=name)
        self.name = self._memory.name
        self.array = np.ndarray(self.shape, dtype=np.uint8, buffer=self._memory.buf)

    def __enter__(self) -> "SharedImage":
        return self

    def __exit__(self, *exc_info) -> None:
        self.array = None  # bloku nie da się zamknąć, dopóki tablica go używa
        try:
            self._memory.close()
        finally:
            if self._owner:
                self._memory.unlink()
