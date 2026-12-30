# Bokiem

Gra driftingowa 3D w przeglądarce. Zachód słońca, dym spod kół i punkty za to, jak długo utrzymasz auto w poślizgu.

👉 **[Zagraj](https://kubabgt.github.io/bokiem/)**

![Drift w porcie](img/port.jpg)

![E36 na przełęczy](img/przelecz.jpg)

| Garaż | Powtórka |
|---|---|
| ![Garaż](img/garaz.jpg) | ![Powtórka](img/powtorka.jpg) |

## ✨ Co tu jest

- **Trzy trasy:** Plac (90 sekund na otwartej przestrzeni), Port (okrążenie między kontenerami) i Przełęcz (długa droga przy barierach).
- **Osiem aut znanych z driftu:** BMW E36 i E46, Silvia S15, AE86, RX-7 FD, 350Z, Skyline R34 i Supra A80. Do tego osiem lakierów, pięć kolorów dymu i skrzydło.
- **Punkty** za kąt i prędkość. Jazda blisko ściany, przerzuty i pierścienie na trasie dają więcej. Łańcuch podbija mnożnik do ×8, ale mocne uderzenie zabiera wszystko, czego nie udało się zapisać.
- **Medale i rekordy** osobno dla każdej trasy.
- **Powtórka** z kamer przy trasie, z przewijaniem i zwolnionym tempem.
- **Nauka driftu** w pięciu krokach, od ruszenia do pierwszego przerzutu.
- **Pomoc w poślizgu**, którą można wyłączyć, jeśli wolisz kontrować samodzielnie. Rusza tylko kierownicą i gazem, nie oszukuje fizyki.
- **Biegi** automatyczne albo ręczne, do tego sprzęgło do zrywania tyłu.

## 🎮 Sterowanie

| | Klawiatura | Pad |
|---|---|---|
| Gaz, hamulec | ↑ ↓ albo W S | RT, LT |
| Skręt | ← → albo A D | lewa gałka |
| Ręczny | Spacja | A albo RB |
| Sprzęgło | Shift | LB |
| Bieg w dół, w górę (ręczna skrzynia) | Q, E | X, B |
| Od nowa, kamera, garaż | R, C, Esc | |

Na telefonie przyciski są na ekranie.

Najprostszy przepis: rozpędź się, skręć, dotknij ręcznego i nie puszczaj gazu. Skręt w stronę zakrętu powiększa kąt, w przeciwną zmniejsza, a mocno w przeciwną robi przerzut. Puszczenie gazu prostuje auto.

## 🤓 Jak to działa (w skrócie)

- Fizyka liczy się 240 razy na sekundę. Każde koło ma własny docisk, który zmienia się przy gazie, hamowaniu i w zakręcie.
- Opona ma jedną pulę przyczepności na jazdę w przód i w bok. Kiedy tylne koła buksują, tył traci trzymanie z boku i auto idzie w poślizg.
- Silnik ma krzywą momentu, odcięcie i opóźnienie turbo, a między nim i kołami są sprzęgło, skrzynia i zblokowany dyfer.
- Puszczona kierownica kontruje sama, tak jak w prawdziwym aucie, bo koła ustawiają się w stronę jazdy.
- Obraz to czyste WebGL2, bez silnika i bibliotek. Auta, kontenery, drzewa i niebo powstają w kodzie, nie ma żadnych modeli do pobrania.
- Dym to do 700 miękkich chmurek, które rosną, zwalniają i mieszają się ze sobą. Pojawia się tylko wtedy, kiedy tylne koła naprawdę się ślizgają.
- Dźwięk silnika i pisk opon też są liczone na żywo.
- Powtórka zapisuje pozycję auta w każdej klatce, a kamery ustawiają się tam, gdzie auto zaraz będzie.

Masa, rozstaw osi, przełożenia i obroty są zbliżone do seryjnych aut, a moc jest jak po typowym tuningu do driftu. Zawieszenie i opony są uproszczone, to nadal gra w przeglądarce.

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
