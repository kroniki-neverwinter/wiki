---
title: 'Płatnerstwo'
---

## Ogólne zasady

Weź **lekki młot** do prawej ręki i użyj kowadła. W oknie **Kuźnia** wybierz **Tworzenie zbroi**.

1. Po lewej wybierz **kruszec**, grupę i wzór, np. **Stal → Zbroje → Napierśnik**.
2. Na rycinie sprawdź bazowe statystyki przedmiotu, liczbę sztab, czas i punkty. **Zr** oznacza maksymalną premię ze Zręczności do KP. Ikona oka otwiera podgląd przedmiotu.
3. Po prawej wybierz **Wsad**. Paski pokazują szanse na poszczególne jakości przy szybkim kuciu. Poniżej sprawdzisz **Gniazda**, **Punkty** i **Premie kruszcu**.
4. Jeśli chcesz podpisać wyrób imieniem postaci, włącz **Znak markowy**.

| Przycisk | Przebieg kucia | Najwyższa jakość |
|----------|----------------|------------------|
| **Wykuj** | Kucie zawsze się udaje. Od razu rusza odliczanie. | Bardzo wysoka |
| **Kuj mistrzowsko** | Samodzielnie kształtujesz i hartujesz odkuwkę. Może pęknąć. | Mistrzowska |

W obu trybach zużywasz sztaby na początku. Czas podany na rycinie liczy się od kliknięcia **Wykuj** lub od hartowania. Po upływie tego czasu wróć do kowadła i wybierz **Tworzenie zbroi → Odbierz**.

Czas płynie także po wylogowaniu. W trakcie odliczania możesz wytapiać sztaby, ale kolejne **czasochłonne** rzemiosło rozpoczniesz dopiero po zakończeniu pracy.

### Wzory i koszt wykonania

Grupa **Zbroje** obejmuje trzy specjalizacje. Sprawdź, która z nich daje premię do wybranego wzoru.

| Grupa w menu | Wzór | Specjalizacja | Sztaby | Czas |
|--------------|------|---------------|--------|------|
| Zbroje | Koszulka kolcza | Kolcze | 2 | 120 min |
| Zbroje | Kolczuga | Kolcze | 3 | 150 min |
| Zbroje | Zbroja łuskowa | Łuskowe i paskowe | 2 | 120 min |
| Zbroje | Zbroja paskowa | Łuskowe i paskowe | 3 | 180 min |
| Zbroje | Napierśnik | Płytowe | 3 | 150 min |
| Zbroje | Zbroja półpłytowa | Płytowe | 4 | 210 min |
| Zbroje | Zbroja płytowa | Płytowe | 4 | 240 min |
| Tarcze | Mała tarcza | Tarcze | 1 | 60 min |
| Tarcze | Duża tarcza | Tarcze | 2 | 120 min |
| Tarcze | Pawęż | Tarcze | 3 | 180 min |
| Hełmy i karwasze | Hełm lub Karwasze Siły | Hełmy i karwasze | 1 | 60 min |

### Kruszec i wsad

| Kruszec | Wymagany poziom | KP zbroi, tarczy i hełmu | Siła z karwaszy | Maks. gniazd |
|---------|-----------------|---------------------------|-----------------|--------------|
| Stal | 0 | +1 | +1 | 1 |
| Adamant | 7 | +2 | +2 | 2 |
| Mithral | 9 | +3 | +3 | 3 |

Hełmy dodatkowo zmniejszają obrażenia fizyczne o **3%** (stal), **6%** (adamant) lub **9%** (mithral). Dają też odpowiednio +1, +2 lub +3 do Blefu i Zastraszania.

Możesz wybrać sztaby **Zwykłe** lub [**Hartowane**](./10-Metalurgia.md#hartowanie). Jeśli zabraknie hartowanych, gra uzupełni wsad zwykłymi. Pełny hartowany wsad daje **+10 do Kunsztu**. Przy zbroi płytowej dwie hartowane sztaby z czterech dają +5.

### Kucie mistrzowskie

Przygotuj przynajmniej 1 sztukę **węgla drzewnego**. Wypełnij pasek **Kształtu**, a następnie wybierz **Hartowanie w oleju**.

| Sztaby | Wymagany Kształt | Początkowa Wytrzymałość |
|--------|------------------|-------------------------|
| 1 | 80 | 10 |
| 2 | 100 | 12 |
| 3 | 120 | 14 |
| 4 | 140 | 16 |

Przy każdej akcji wymagającej testu gra rzuca `k20 + połowa modyfikatora cechy`. Połowę zaokrągla w dół. Poziom rzemiosła wpływa na Kunszt, ale nie zwiększa wyniku tej akcji.

Wynik równy ST lub wyższy oznacza sukces. Naturalna 1 zawsze oznacza porażkę, a naturalna 20 zawsze oznacza sukces.

| Akcja | Test | Sukces | Porażka |
|-------|------|--------|---------|
| Mocne uderzenie | Siła | +35 Kształtu, −2 Wytrzymałości | +15 Kształtu, −3 Wytrzymałości |
| Precyzyjne kucie | Zręczność | +10 Kształtu, +1 do +4 Szlifu | +5 Kształtu |
| Rozgrzanie | Bez testu | Pełny Żar (3) za 1 węgiel i 1 punkt Wytrzymałości | — |
| Hartowanie w oleju | Mądrość | +2 Szlifu za każdy pozostały punkt Żaru | −5 Szlifu |

Każdy punkt **Szlifu** daje +1 do Kunsztu (maks. +20). Każde uderzenie młota zużywa 1 punkt **Żaru**.

- **Biały żar** podwaja zysk Szlifu w następnej akcji.
- **Nierówny żar** podwaja koszt Mocnego uderzenia.
- Przy **Zimnej stali** (0 Żaru) każda akcja poza Rozgrzaniem kosztuje dodatkowe 2 punkty Wytrzymałości.

Gdy **Wytrzymałość spadnie do zera**, odkuwka pęka. Za każdą sztabę odzyskujesz 1 sztukę złomu. Nie otrzymujesz punktów Płatnerstwa.

**Przerwij sesję** zapisuje postęp. Wybierz **Wróć do odkuwki**, aby wznowić pracę z zerowym Żarem. Niedokończona odkuwka blokuje kucie zbroi i [broni](./06-Kowalstwo.md).

### Jakość i premie kruszcu

O jakości decyduje **Kunszt + k20**. Na Kunszt składają się poziom Płatnerstwa, premie za wsad, specjalizację i Szlif oraz kara za trudność wzoru. Najedź na paski jakości, aby sprawdzić szczegóły.

| Jakość | Wynik | Gniazda | Adamant – DR | Mithral – ASF | Mithral – Umiej. |
|--------|-------|---------|--------------|---------------|------------------|
| Powyżej średniej | do 24 | 0 | 5/+1 | −10% | +1 |
| Wysoka | 25–39 | 1 | 5/+1 | −15% | +2 |
| Bardzo wysoka | 40–59 | 2 | 5/+2 | −20% | +3 |
| Doskonała | 60–84 | 2, mithral 3 | 5/+3 | −25% | +4 |
| Mistrzowska | od 85 | 3 | 5/+3 | −30% | +5 |

- **DR** to redukcja obrażeń. Otrzymują ją tylko adamantowe zbroje.
- **ASF** to szansa niepowodzenia czaru. Jeśli rycina pokazuje 20% ASF, mithral obniży tę wartość najwyżej o 20 punktów procentowych.
- **Umiej.** to premia do Ukrywania, Cichego chodu i Akrobatyki. Ogranicza ją **Kara** za pancerz. Przy karze −2 możesz uzyskać maksymalnie +2 do każdej z tych umiejętności.

Mithralowe zbroje i tarcze ważą 80% zwykłego ciężaru. Premie do ASF i umiejętności z mithralu dotyczą tylko zbroi i tarcz.

Liczbę gniazd ogranicza kruszec. **Trzy gniazda** uzyskasz tylko na mithralowym przedmiocie doskonałej lub mistrzowskiej jakości. Dzięki trzem [Runom Mocy](../09-Przedmioty/03-Przedmioty%20runiczne.md#runa-mocy) możesz podnieść premię do **+6 KP** lub **+6 do Siły** na karwaszach.

### Rozwój rzemiosła

Kolor nazwy wzoru podpowiada, ile punktów Płatnerstwa otrzymasz przy odbiorze.

| Kolor wzoru | Poziom wzoru względem poziomu Płatnerstwa | Punkty |
|-------------|-------------------------------------------|--------|
| Miedziany | Równy lub wyższy | 3 |
| Jasnozłoty | Niższy o 1–5 | 2 |
| Zielony | Niższy o 6–10 | 1 |
| Szary | Niższy o więcej niż 10 | 0 |

- **Pierwsze wykucie** danego typu przedmiotu daje +2 punkty. Zmiana kruszcu nie odnawia tej premii.
- **Kucie mistrzowskie** daje +1 punkt, jeśli sam wzór daje przynajmniej 1 punkt.

Maksymalny poziom Płatnerstwa to **30** (465 punktów). Za każdy awans otrzymujesz `100 + 5 × nowy poziom` XP.

### Specjalizacje

Co 5 poziomów Płatnerstwa otrzymujesz 1 punkt specjalizacji. Kliknij **Specjalizacje** obok paska poziomu, wybierz **+** przy grupie i potwierdź wybór. **Wydanych punktów nie można odzyskać.**

Każdy stopień daje **+2 do Kunsztu** w wybranej grupie (maks. 5 stopni, czyli +10). Płatnerstwo i Kowalstwo mają osobne punkty specjalizacji.
