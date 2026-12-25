from multiprocessing.shared_memory import SharedMemory

import numpy as np


class SharedImage:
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
        self.array = None
        try:
            self._memory.close()
        finally:
            if self._owner:
                self._memory.unlink()
