# Bokiem

Gra driftingowa 3D w przeglądarce. Zachód słońca, dym spod kół i punkty za to, jak długo utrzymasz auto w poślizgu.

👉 **[Zagraj](https://kubabgt.github.io/bokiem/)**

![Drift w porcie](img/port.jpg)

| Garaż | Powtórka |
|---|---|
| ![Garaż](img/garaz.jpg) | ![Powtórka](img/powtorka.jpg) |

## ✨ Co tu jest

- **Trzy trasy:** Plac (90 sekund na otwartej przestrzeni), Port (okrążenie między kontenerami) i Przełęcz (długa droga przy barierach).
- **Pięć aut** z różną mocą i masą, osiem lakierów, pięć kolorów dymu i skrzydło.
- **Punkty** za kąt i prędkość. Jazda blisko ściany, przerzuty i pierścienie na trasie dają więcej. Łańcuch podbija mnożnik do ×8, ale mocne uderzenie zabiera wszystko, czego nie udało się zapisać.
- **Medale i rekordy** osobno dla każdej trasy.
- **Powtórka** z kamer przy trasie, z przewijaniem i zwolnionym tempem.
- **Nauka driftu** w pięciu krokach, od ruszenia do pierwszego przerzutu.
- **Pomoc w poślizgu**, którą można wyłączyć, jeśli wolisz kontrować samodzielnie.

## 🎮 Sterowanie

| | Klawiatura | Pad |
|---|---|---|
| Gaz, hamulec | ↑ ↓ albo W S | RT, LT |
| Skręt | ← → albo A D | lewa gałka |
| Ręczny | Spacja | A albo RB |
| Od nowa, kamera, garaż | R, C, Esc | |

Na telefonie przyciski są na ekranie.

Najprostszy przepis: rozpędź się, skręć, dotknij ręcznego i nie puszczaj gazu. Gaz trzyma kąt, a skręt decyduje, dokąd jedziesz.

## 🤓 Jak to działa (w skrócie)

- Fizyka liczy się 240 razy na sekundę. Przednie i tylne opony mają osobną przyczepność, a tylna traci ją, kiedy koła kręcą się szybciej, niż auto jedzie.
- Obraz to czyste WebGL2, bez silnika i bibliotek. Auta, kontenery, drzewa i niebo powstają w kodzie, nie ma żadnych modeli do pobrania.
- Dym to do 700 miękkich chmurek, które rosną, zwalniają i mieszają się ze sobą. Pojawia się tylko wtedy, kiedy tylne koła naprawdę się ślizgają.
- Dźwięk silnika i pisk opon też są liczone na żywo.
- Powtórka zapisuje pozycję auta w każdej klatce, a kamery ustawiają się tam, gdzie auto zaraz będzie.

To gra, nie symulator. Moc i masa aut są zbliżone do prawdziwych, ale prowadzenie jest ustawione tak, żeby drift wychodził na klawiaturze.

## 📁 Co jest w folderach

- `js/fizyka.js`: opony, poślizg, pomoc i zderzenia
- `js/mapy.js`, `js/tor.js`: trasy
- `js/punkty.js`: łańcuch, mnożnik i medale
- `js/swiat.js`, `js/karoseria.js`: grafika 3D
- `js/gra.js`: ekrany, sterowanie, kamery i powtórka
- `js/dzwiek.js`: dźwięk
- `test/`: testy fizyki, tras i punktów, razem z automatem, który sam przejeżdża okrążenie

## 🚀 Jak odpalić u siebie

```
git clone https://github.com/kubabgt/bokiem
cd bokiem
npx serve
```

Testy: `npm test`
