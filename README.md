# Bloom English — B2 → C1

Bezpłatna, instalowalna aplikacja PWA do nauki angielskiego. Działa na Androidzie i iPhonie, również offline. Nie zawiera reklam, abonamentu, logowania, analityki ani płatnego API.

## Co zawiera

- 8 lekcji B2–C1 z tekstami, gramatyką i słownictwem;
- 40 automatycznie sprawdzanych ćwiczeń z wyjaśnieniami;
- 48 fiszek z systemem powtórek rozłożonych w czasie;
- 2 testy okresowe;
- 3 zadania writing i przycisk do sprawdzenia tekstu na własnym koncie ChatGPT;
- statystyki, serię dni nauki i osiągnięcia;
- lokalny zapis postępów oraz eksport/import kopii JSON;
- manifest PWA, ikonę i tryb offline.

## Uruchomienie lokalne

Aplikacja nie wymaga instalowania zależności. Trzeba podać folder przez dowolny prosty serwer HTTP, ponieważ tryb offline PWA nie działa po otwarciu pliku `index.html` bezpośrednio z dysku.

Przykład z Pythonem:

```powershell
python -m http.server 4173
```

Następnie otwórz `http://localhost:4173`.

## Bezpłatna publikacja

Najprostsza droga to [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site). Usługa jest dostępna bezpłatnie dla publicznych repozytoriów na koncie GitHub Free.

1. Utwórz bezpłatne repozytorium na GitHubie i wgraj zawartość tego folderu.
2. W repozytorium otwórz **Settings → Pages**.
3. W sekcji **Build and deployment** wybierz **Deploy from a branch**.
4. Wybierz gałąź `main`, folder `/ (root)` i zapisz.
5. Otrzymasz adres w formie `https://nazwa-uzytkownika.github.io/nazwa-repozytorium/`.

Wszystkie odwołania w aplikacji są względne, więc działa ona także w podfolderze GitHub Pages.

## Instalacja na telefonie

### Samsung S20 / S21

1. Otwórz opublikowany adres w Chrome lub Samsung Internet.
2. W Chrome wybierz menu `⋮` → **Zainstaluj aplikację** albo **Dodaj do ekranu głównego**.
3. W Samsung Internet wybierz menu `☰` → **Dodaj stronę do** → **Ekran startowy**.

### iPhone

1. Otwórz adres w Safari.
2. Dotknij **Udostępnij**.
3. Wybierz **Dodaj do ekranu początkowego** i potwierdź.

Po pierwszym pełnym otwarciu aplikacja zapisze zasoby w pamięci urządzenia i będzie dostępna offline.

## Dane i kopie zapasowe

Postępy są przechowywane w `localStorage` wyłącznie na urządzeniu. Przed zmianą telefonu lub wyczyszczeniem danych przeglądarki użyj w aplikacji: **Ustawienia → Eksportuj kopię**. Na nowym urządzeniu wybierz **Importuj kopię**.

## Kontrola techniczna

Test integralności nie wymaga bibliotek zewnętrznych:

```powershell
node tests/validate.mjs
node --check app.js
node --check data.js
```
