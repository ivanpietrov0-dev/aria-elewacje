# ARIA Kamil Kasprzak — strona firmowa v0.2 premium layout

Statyczna strona firmowa dla ARIA Kamil Kasprzak, przygotowana jako premium portfolio dla nowoczesnych elewacji, detali LED, podbitek i termomodernizacji w Lublinie oraz okolicach.

Wersja v0.2 przebudowuje układ w kierunku bardziej designerskiej strony architektonicznej: mocny hero, statystyki, portfolio na pierwszym planie, filtry realizacji, proces pracy, sekcję detali i mocne CTA do bezpłatnej wyceny.

## Uruchomienie lokalnie

Najprościej otworzyć `index.html` w przeglądarce.

Można też uruchomić prosty serwer statyczny:

```powershell
python -m http.server 8080
```

Adres lokalny:

```text
http://127.0.0.1:8080
```

## Pliki projektu

- `index.html` — struktura strony, SEO, sekcje i zdjęcia realizacji ARIA.
- `styles.css` — cały layout premium, responsywność i interakcje wizualne.
- `script.js` — centralne dane kontaktowe, formularz mailto, menu mobile i filtry portfolio.
- `assets/` — zdjęcia realizacji, detali i pliki techniczne.
- `robots.txt`, `sitemap.xml`, `favicon.svg` — pliki wdrożeniowe.

## Gdzie wpisać dane firmy

Dane kontaktowe są w jednym miejscu, na początku `script.js`:

```js
const SITE_CONTACT = Object.freeze({
  phone: "532 207 648",
  phoneHref: "+48532207648",
  email: "kamilkasprzak001@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61574496834024",
  address: "Droga Męczenników Majdanka 34/42, Lublin, Poland",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Droga%20M%C4%99czennik%C3%B3w%20Majdanka%2034%2F42%2C%20Lublin%2C%20Poland",
  location: "Lublin i okolice",
});
```

Pola:

- `phone` — numer telefonu widoczny na stronie.
- `phoneHref` — numer telefonu używany przez wszystkie linki `tel:`.
- `email` — adres e-mail używany przez wszystkie linki `mailto:` i formularz wyceny.
- `facebook` — link do profilu Facebook firmy.
- `address` — adres widoczny w kontakcie i stopce.
- `mapsUrl` — link do map dla adresu.
- `location` — obszar działania, obecnie `Lublin i okolice`.

## Domena

Przed publikacją trzeba podmienić placeholder:

```text
https://twoja-domena.pl/
```

Miejsca do zmiany:

- `index.html` — `canonical`, `og:image`, `twitter:image`.
- `robots.txt` — adres sitemap.
- `sitemap.xml` — adres strony.

Nie podmieniać domeny, dopóki nie zostanie podany finalny adres.

## Zdjęcia ARIA

Do strony dodano przekazane zdjęcia projektu ARIA. Główne pliki używane w layoucie:

| Miejsce | Plik | Opis |
| --- | --- | --- |
| Hero / CTA / LED | `assets/aria-hero-led.jpg` | przycięte zdjęcie domu z liniowym LED |
| Elementy drewnopodobne | `assets/aria-drewno-prace.jpg` | prace przy strefie tarasowej i przeszkleniach |
| Nowoczesna elewacja | `assets/aria-nowoczesna-final.jpg` | finalny efekt: biel, grafit i drewno |
| Klasyczna elewacja | `assets/aria-klasyczna-elewacja.jpg` | jasna elewacja z podbitką i rynnami |
| Podbitka | `assets/aria-podbitka-szczyt.jpg` | detal podbitki przy szczycie |
| Rynny i obróbki | `assets/aria-podbitka-rynny.jpg` | podbitka, narożnik rynny i pion spustowy |

Do galerii dodano także publicznie dostępne zdjęcia z profilu Facebook ARIA Kamil Kasprzak. Oryginały zapisano jako `assets/aria-facebook-01.jpg` do `assets/aria-facebook-11.jpg`, a na stronie używane są czyste kadry bez napisów relacji:

| Miejsce | Plik | Opis |
| --- | --- | --- |
| LED / nocny dom | `assets/aria-fb-led-night.jpg` | nowoczesny dom z liniowym LED |
| Nowoczesna elewacja | `assets/aria-fb-modern-wood.jpg` | grafit, biel i pionowe elementy drewnopodobne |
| Finalny narożnik | `assets/aria-fb-final-corner.jpg` | gotowa elewacja z drewnopodobnymi detalami |
| LED zimą | `assets/aria-fb-led-winter.jpg` | efekt oświetlenia LED po zmroku |
| Front i wejście | `assets/aria-fb-front-steps.jpg` | nowoczesna strefa wejściowa z dużymi przeszkleniami |
| Detal pod LED | `assets/aria-fb-led-detail.jpg` | okładzina drewnopodobna i detal pod oświetlenie |
| Przygotowanie LED | `assets/aria-fb-led-prep.jpg` | prowadzenie listew i instalacji pod LED |
| Obniżona podbitka | `assets/aria-fb-lowered-soffit.jpg` | detal przy przeszkleniach i przygotowanie pod wykończenie |
| LED z bliska | `assets/aria-fb-led-close-night.jpg` | wieczorny efekt LED i drewnopodobne panele |
| Etap realizacji | `assets/aria-fb-work-progress.jpg` | prace elewacyjne w trakcie |

Plik `assets/aria-facebook-sources.json` zapisuje źródłowe linki do publicznych zdjęć z Facebooka, z których przygotowano kadry. Grafika/logo z Facebooka (`aria-facebook-02.jpg`) jest zachowana w assetach, ale nie jest użyta jako realizacja.

### Dodatkowa galeria ARIA

Do sekcji `Wybrane realizacje` dodano pełną galerię z 40 przekazanych zdjęć. Pliki zostały zoptymalizowane do weba i zapisane jako:

```text
assets/aria-extra-01.jpg
...
assets/aria-extra-40.jpg
```

Mapa źródeł znajduje się w:

```text
assets/aria-extra-sources.json
```

Ten plik pozwala sprawdzić, z którego oryginalnego zdjęcia powstał każdy asset `aria-extra`. Galeria jest opisana w `index.html` w bloku `#galeria-aria`; tam można zmieniać podpisy, alt texty i kolejność zdjęć.

Zdjęcia powinny być skompresowane przed wrzuceniem. Zalecenie: JPEG/WebP, jakość około 75-85%, bez widocznej utraty jakości.

## Formularz wyceny

Formularz działa bez backendu i bez zewnętrznego API. Po wysłaniu:

- sprawdza wymagane pola,
- pokazuje komunikat,
- przygotowuje wiadomość e-mail przez `mailto:`,
- używa tematu `Zapytanie o elewację — ARIA`,
- w treści maila umieszcza dane z formularza.

Docelowo można go przepiąć na backend lub usługę formularzy, ale v0.2 działa jako bezpieczna wersja statyczna.

## Wdrożenie online

### Netlify drag & drop

1. Wejść na Netlify.
2. Wybrać ręczne wdrożenie strony statycznej.
3. Przeciągnąć cały katalog projektu.
4. Po wdrożeniu podpiąć domenę i zaktualizować placeholder domeny w plikach.

### Vercel static deploy

1. Utworzyć nowy projekt w Vercel.
2. Wgrać katalog jako stronę statyczną bez frameworka.
3. Ustawić katalog główny jako folder z `index.html`.
4. Po wdrożeniu podpiąć domenę i zaktualizować `canonical`, `sitemap.xml`, `robots.txt`, `og:image`.

### Zwykły hosting FTP

1. Połączyć się z hostingiem przez FTP/SFTP.
2. Wgrać zawartość katalogu projektu do katalogu publicznego, np. `public_html`.
3. Upewnić się, że `index.html`, `robots.txt`, `sitemap.xml` i `favicon.svg` są w głównym katalogu publicznym.
4. Sprawdzić stronę na docelowej domenie.

## TODO przed publikacją finalną

1. Potwierdzić, które zdjęcia mają być opisane jako konkretne lokalizacje lub typy prac.
2. Potwierdzić statystyki w hero: `17+ lat doświadczenia` i `150+ realizacji`.
3. Podmienić `https://twoja-domena.pl/` na finalną domenę.
4. Ustawić finalne `og:image` i `twitter:image` po wyborze domeny.
5. Podmienić placeholdery opinii na prawdziwe opinie klientów albo tymczasowo ukryć sekcję opinii.
6. Po finalnych danych ponownie sprawdzić desktop, mobile, formularz i konsolę.
