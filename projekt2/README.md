# Projekt 2 – równoległe filtrowanie obrazów

Aplikacja wczytuje zestaw dużych obrazów i nakłada na nie filtry w puli procesów
(`ProcessPoolExecutor`). Piksele są przekazywane przez pamięć współdzieloną
(`SharedMemory`), a czasy przetwarzania trafiają do `logs/processing.log`.

## Uruchomienie

Wymagany Python 3.10 lub nowszy.

```bash
pip install -r requirements.txt
python main.py --demo                                # generuje przykładowe obrazy i je przetwarza
python main.py -i zdjecia -f sepia gray+gauss+sobel  # własne obrazy i filtry
python benchmark.py                                  # jeden proces / pickle / SharedMemory
python -m pytest                                     # testy
```

Wszystkie opcje: `python main.py --help`.

Filtry: `gray`, `sepia`, `gauss`, `sobel`, `laplace`, `sharpen`. Znak `+` łączy je
w łańcuch, np. `gray+gauss+sobel`. Nowy filtr dodaje się jednym wpisem w słowniku
`FILTERS` w pliku `filters.py`.

## Pliki

| Plik | Zawartość |
|---|---|
| `main.py` | argumenty wiersza poleceń, start programu |
| `config.py` | dane autora i ustawienia domyślne |
| `filters.py` | splot i filtry w czystym NumPy |
| `processor.py` | wątki, pula procesów, podział obrazu na paski |
| `shared_image.py` | obraz w pamięci współdzielonej |
| `image_io.py` | odczyt i zapis plików (Pillow tylko dekoduje i koduje pliki) |
| `logger_setup.py` | logowanie do pliku i na konsolę |
| `benchmark.py` | porównanie wydajności |

## Jak to działa

1. **Architektura hybrydowa.** Wątki wczytują i zapisują pliki (I/O-bound),
   a procesy liczą filtry (CPU-bound), omijając GIL.
2. **Podział na paski.** Jeden obraz to wiele zadań po 256 wierszy, więc wszystkie
   rdzenie pracują nawet przy jednym pliku. `--strip-rows` działa podobnie do `chunksize`:
   małe paski to większy narzut IPC, duże to gorszy podział pracy.
3. **Margines paska.** Splot potrzebuje sąsiednich wierszy, dlatego pasek jest pobierany
   z marginesem równym sumie promieni filtrów. Wynik jest identyczny jak bez podziału
   (sprawdzają to testy).
4. **Pamięć współdzielona.** Przez pickle przechodzi tylko nazwa bloku i numery wierszy.
   `Lock` nie jest potrzebny, bo każdy proces zapisuje inne wiersze.
5. **Metoda `spawn`.** Działa tak samo na Windows, Linux i macOS oraz jest bezpieczna
   w programie z wątkami.

## Obsługa błędów

- uszkodzony plik lub nagła śmierć procesu – błąd trafia do logu; uszkodzony plik
  nie przerywa przetwarzania pozostałych,
- wyjątek z procesu roboczego wraca do procesu głównego przez `future.result()`,
- pamięć współdzielona jest zwalniana także po błędzie (`with`),
- brak katalogu, brak obrazów, nieznany filtr, Ctrl+C – czytelny komunikat i kod wyjścia.

## Przykładowe pomiary

4 rdzenie, Linux, obraz 4000x3000, najlepszy z 3 pomiarów:

| Operacja | Jeden proces | Pula + pickle | Pula + SharedMemory |
|---|---|---|---|
| `gray` | 0.343 s | 0.160 s (2.14x) | 0.156 s (2.19x) |
| `gray+gauss+sobel` | 3.501 s | 0.956 s (3.66x) | 0.937 s (3.74x) |

Im cięższy filtr, tym bliżej idealnego przyspieszenia 4x. W tym pomiarze SharedMemory
jest tylko minimalnie szybsza od pickle: paski są niewielkie, a czas pamięci
współdzielonej obejmuje też utworzenie bloków i skopiowanie obrazu do i z nich.
