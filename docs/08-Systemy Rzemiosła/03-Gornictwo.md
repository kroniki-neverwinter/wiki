---
title: 'Górnictwo'
---

## Ogólne zasady

Weź **kilof** do prawej ręki i użyj żyły lub zaatakuj ją kilofem. Otworzy się okno **Wydobycie**. Na początek wystarczy dowolny kilof i żyła żelaza.

1. Po lewej sprawdź **Stabilność** żyły. Zaczynasz z 4 punktami.
2. Po prawej wybierz jedną z **Technik**. Procent przy technice pokazuje szansę na wydobycie rudy.
3. W sekcji **Twoje akcje** sprawdź wynik rzutu. Urobek od razu trafia do plecaka.
4. Gdy Stabilność spadnie do zera, zobaczysz podsumowanie sesji i zdobyte punkty Górnictwa.

Kliknij **Przerwij sesję**, aby wrócić do żyły później. Zamknięcie okna, odejście, walka, odpoczynek lub rzucenie czaru też przerywają pracę. Zachowujesz urobek, a po powrocie wznawiasz sesję z pozostałą Stabilnością.

### Żyły i wymagania

**Każda postać ma własny zapas rudy w żyle.**

| Żyła | Wymagany poziom | Wymagany kilof | ST wydobycia | Ostatni poziom z punktami |
|------|-----------------|----------------|--------------|----------------------------|
| Żelazo | 0 | Dowolny | 12 | 5 |
| Miedź | 3 | Dowolny | 14 | 8 |
| Srebro | 6 | Dowolny | 16 | 11 |
| Złoto | 9 | Dowolny | 19 | 14 |
| Zimne żelazo | 12 | Dowolny | 23 | 17 |
| Adamant | 15 | Adamantowy lub mithralowy | 29 | 19 |
| Mithral | 18 | Mithralowy | 34 | 19 |

### Techniki wydobycia

| Technika | Czas | Stabilność | Efekt udanej próby |
|----------|------|------------|--------------------|
| Uderzenie | 3 s | −1 | 1 sztuka rudy, jakość zależna od rzutu |
| Mocne uderzenie | 4 s | −2 | 3 sztuki rudy, jakość niższa o jeden stopień |
| Ostrożne odcinanie | 5 s | −1 | 1 sztuka rudy, większa szansa na bryłę |
| Opukanie | 3 s | Bez zmian | +2 do testów wydobycia do końca sesji i informacja o wtrąceniu |
| Stempel | 4 s | +2 | Zużywa 1 Stempel Górniczy z plecaka, bez rzutu |

**Zacznij od Opukania.** Jeśli zobaczysz **wtrącenie**, żyła kryje bryłę. Wybierz wtedy **Ostrożne odcinanie**. Opukania i Stempla możesz użyć po jednym razie na sesję.

**Odprysk** oznacza nieudaną próbę. Tracisz Stabilność i nie otrzymujesz rudy.

### Kilof i test wydobycia

`k20 + poziom Górnictwa + połowa modyfikatora cechy + premie`

Oba uderzenia korzystają z Siły, a Ostrożne odcinanie ze Zręczności. Połowę modyfikatora zaokrąglasz w dół. Mocne uderzenie ma karę −2 do testu.

**Lekki kilof** daje +1 do Ostrożnego odcinania, a **ciężki** +1 do obu uderzeń. Do tego dolicz premię za materiał [kilofa](./06-Kowalstwo.md) i ewentualny dopisek **„Górnika”** (+1 lub +2).

| Materiał kilofa | Premia do wydobycia |
|-----------------|---------------------|
| Stal, srebro alchemiczne lub zimne żelazo | Brak |
| Adamant | +2 |
| Mithral | +4 |

Wynik równy ST żyły lub wyższy oznacza sukces. Naturalna 1 zawsze oznacza porażkę, a 20 sukces.

Przy **Opukaniu** liczy się wyższa z dwóch umiejętności – Wiedza lub Przeszukiwanie. Atut **Znajomość kamienia** daje +4 do Opukania oraz +2 do wydobycia i rozłupywania brył.

### Jakość rudy

Żelazo, zimne żelazo, adamant i mithral występują w trzech jakościach. Miedź, srebro i złoto mają tylko jedną jakość.

| Wynik udanej próby | Uderzenie | Mocne uderzenie | Ostrożne odcinanie |
|--------------------|-----------|-----------------|--------------------|
| Do ST + 5 | Zwykła | Zwykła | Czysta |
| Od ST + 6 do ST + 11 | Czysta | Zwykła | Czysta |
| Od ST + 12 | Wyborna | Czysta | Wyborna |

Rudę przetopisz w [Hucie](./10-Metalurgia.md). Czystą i Wyborną rudę możesz też zachować do [hartowania sztab](./10-Metalurgia.md#hartowanie).

### Rozłupywanie brył

Żyła może kryć **jedną bryłę**. Jeśli jest w niej wtrącenie, każde udane Ostrożne odcinanie daje **60%** szans na znalezienie bryły, a każde udane uderzenie **30%**. Przy Mocnym uderzeniu połowa znalezionych brył pęka.

| Bryła | Żyły | Szansa na wtrącenie | ST rozłupania |
|-------|------|---------------------|---------------|
| Szara bryła | Żelazo, miedź | 25% | 10 |
| Krystaliczna bryła | Srebro, złoto | 30% | 18 |
| Bryła z głębin | Zimne żelazo, adamant, mithral | 35% | 25 |

Weź **lekki młot** do prawej ręki, użyj kowadła i wybierz **Kuźnia → Rozłupywanie brył**. Opcja pojawia się, gdy masz bryły w plecaku. Postać rozłupie je wszystkie po kolei (2 sekundy na sztukę). Walka przerywa pracę.

Do rzutu k20 dodajesz wyższy z poziomów Górnictwa i [Jubilerstwa](./04-Jubilerstwo.md) oraz połowę modyfikatora Mądrości. W bryłach znajdziesz nieoszlifowane kamienie, rudę Ungol lub Zimny Kamień. Nawet przy porażce coś znajdziesz. Wynik o co najmniej 10 wyższy od ST daje dodatkowy przedmiot.

### Rozwój rzemiosła

Za **wyczerpanie żyły** otrzymujesz **2 punkty Górnictwa** i dodatkowy **1 punkt**, jeśli podczas sesji udało ci się wydobyć choć jedną Wyborną rudę. Rozłupywanie brył nie daje punktów.

Po przekroczeniu progu z tabeli żył nadal możesz kopać. Przykładowo, na 6. poziomie żelazo przestaje dawać punkty, ale zdobędziesz je na miedzi i srebrze.

Maksymalny poziom Górnictwa to **20** (210 punktów). Za każdy awans otrzymujesz `100 + 5 × nowy poziom` XP.
