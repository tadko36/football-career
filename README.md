# Filmiki promocyjne

Gałąź `promo`: gotowe filmiki i narzędzia, które robią je z prawdziwego stanu gry.

1. Zbuduj grę z gałęzi `main`: `cd gra-app && npm ci && node build-pwa.js`
2. `GRA=<ścieżka do gra-app/pwa> node narzedzia/film.js 1-draw-the-shot`
3. `OUT=<folder na wynik> bash narzedzia/mix.sh 1-draw-the-shot` (dodaje muzykę i efekty, robi też podgląd klatek .png)

- `stage.js`: wygląd (boisko, karty wyboru, kariera, napisy, ekran końcowy)
- `film.js`: scenariusze; pierwsza cyfra nazwy wybiera scenariusz i ziarno losowości
- `audio.py`: muzyka i efekty zrobione od zera, sterowane zdarzeniami z filmu
- `opisy.md`: opisy pierwszych filmików
