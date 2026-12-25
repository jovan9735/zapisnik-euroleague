# Zapisnik: plan i dizajn aplikacije

23. decembar 2026.

## Šta pravimo

Zapisnik je dnevnik utakmica Evrolige: obeležiš utakmicu koju si gledao, daš ocenu od 1 do 5, izabereš igrača utakmice i napišeš utisak. To je projekat za portfolio od oko 20 sati, u kome većinu koda pišeš ti.

**Prva verzija ima:**

- utakmice tekuće sezone po kolima, sa filterom po timu
- dodavanje, izmenu i brisanje utiska
- dnevnik sa filterima i prosečnom ocenom
- svetlu i tamnu temu, za telefon i računar

**Prva verzija nema:**

- registraciju i lozinke
- rezultate uživo
- statistiku igrača i grafikone
- logotipe klubova i slike igrača

Iako nema prijave, svaki posetilac ima svoj dnevnik. Pregledač pri prvoj poseti napravi nasumičan ID, sačuva ga i šalje serveru. Tako regruter može da isproba aplikaciju, a ne može da obriše tvoje utiske.

## Ekrani

Aplikacija ima tri ekrana, nacrtana u folderu `docs/ekrani`.

| Ekran | Adresa | Šta korisnik radi |
| --- | --- | --- |
| Utakmice | `/` | Bira kolo i tim, vidi rezultate i svoje ocene |
| Utakmica | `/games/:id` | Upisuje, menja ili briše utisak |
| Moj dnevnik | `/diary` | Čita i filtrira svoje utiske |

Svaki ekran ima i stanja koja se lako zaborave: učitavanje, grešku i praznu listu. Izgled podseća na košarkaški zapisnik, pa je ocena broj zaokružen crvenom olovkom.

## Tabele u bazi

Dovoljne su tri tabele: timovi, utakmice i utisci. Ovaj SQL je pokrenut i proveren na PostgreSQL 16.

```sql
CREATE TABLE teams (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE games (
  id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  season     INTEGER NOT NULL,
  game_code  INTEGER NOT NULL,
  round      INTEGER NOT NULL,
  starts_at  TIMESTAMPTZ NOT NULL,
  home_team  TEXT NOT NULL REFERENCES teams (code),
  away_team  TEXT NOT NULL REFERENCES teams (code),
  home_score INTEGER,
  away_score INTEGER,
  UNIQUE (season, game_code)
);

CREATE TABLE entries (
  id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  visitor_id UUID NOT NULL,
  game_id    INTEGER NOT NULL REFERENCES games (id),
  rating     INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  mvp        TEXT,
  note       TEXT NOT NULL DEFAULT '' CHECK (char_length(note) <= 500),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (visitor_id, game_id)
);
```

- **Rezultat sme da bude prazan**, jer utakmica možda još nije odigrana.
- **`UNIQUE (season, game_code)`** sprečava da se ista utakmica upiše dvaput kad server ponovo preuzme raspored.
- **`UNIQUE (visitor_id, game_id)`** znači jedan utisak po utakmici za svakog posetioca.
- **Ocena i dužina utiska** proveravaju se i u bazi, jer formu u pregledaču svako može da zaobiđe.

## API rute

Server ima devet ruta: šest za čitanje i tri za upis.

| Ruta | Šta radi |
| --- | --- |
| `GET /api/rounds` | Vraća sva kola i tekuće kolo |
| `GET /api/teams` | Vraća timove za padajući meni |
| `GET /api/games?round=16&team=PAR` | Vraća utakmice kola; tim nije obavezan |
| `GET /api/games/:id` | Vraća jednu utakmicu i tvoj utisak |
| `GET /api/games/:id/players` | Vraća igrače za izbor igrača utakmice |
| `GET /api/entries?team=PAR&minRating=4` | Vraća dnevnik, broj utakmica i prosek |
| `POST /api/entries` | Dodaje utisak |
| `PUT /api/entries/:id` | Menja utisak |
| `DELETE /api/entries/:id` | Briše utisak |

Jedna utakmica u odgovoru izgleda ovako. Iz ovoga pišeš svoj prvi TypeScript tip:

```json
{
  "id": 1,
  "round": 16,
  "startsAt": "2026-12-16T19:30:00Z",
  "home": { "code": "PAR", "name": "Partizan", "score": 84 },
  "away": { "code": "ZAL", "name": "Žalgiris", "score": 79 },
  "myEntry": { "id": 7, "rating": 4, "mvp": "M. Petrović", "note": "Preokret na kraju." }
}
```

Kad utakmica nije odigrana, `score` je `null`. Kad nema utiska, `myEntry` je `null`.

- **400:** uneti podaci nisu ispravni, na primer ocena 6
- **404:** utakmica ili utisak ne postoji
- **409:** ta utakmica je već u dnevniku

ID posetioca ide u zaglavlju `X-Visitor-Id`. Svaki upit nad utiscima mora da ga proveri, da niko ne menja tuđ dnevnik.

## React komponente i Context

Stranice učitavaju podatke i čuvaju stanje, a manje komponente samo prikazuju ono što dobiju kroz props.

| Komponenta | Zadatak | Šta na njoj učiš |
| --- | --- | --- |
| `GamesPage` | Učitava izabrano kolo | `useState`, `useEffect` |
| `RoundPicker` | Prethodno i sledeće kolo | props i funkcija kao prop |
| `TeamSelect` | Izbor tima, koristi se na dva ekrana | ponovna upotreba komponente |
| `GameRow` | Jedna utakmica: ocenjena, neocenjena ili neodigrana | uslovni prikaz |
| `GamePage` | Utakmica i njen utisak | parametar iz adrese |
| `EntryForm` | Ocena, igrač i utisak, sa proverom unosa | forme i greške |
| `RatingInput` | Izbor ocene od 1 do 5 | kontrolisano polje |
| `DiaryPage` | Lista utisaka i filteri | izvedeni podaci, `filter` i `map` |
| `EntryCard` | Jedan utisak, izmena i brisanje | događaji |

Aplikacija ima dva Contexta:

1. **`ThemeProvider`** čuva svetlu ili tamnu temu. Njega piše i objašnjava AI agent, kao primer.
2. **`TeamProvider`** čuva izabrani tim, da isti izbor važi u utakmicama i u dnevniku. Njega pišeš ti, po uzoru na prvi.

## Ko šta piše

Ti pišeš sve o čemu te mogu pitati na intervjuu, a AI agent ono što već znaš ili što se piše jednom.

| Ti | AI agent |
| --- | --- |
| TypeScript tipovi | Podešavanje projekta (Vite, Express, TypeScript) |
| Komponente i stanje | CSS i statičan JSX bez logike |
| `TeamProvider` | `ThemeProvider` kao primer |
| Express rute i SQL upiti | Probni podaci |
| Testovi | Prvi test kao primer |
| README svojim rečima | Pregled koda posle svakog koraka |

Kad zapneš, pomoć ide ovim redom:

1. pitanje koje te usmerava
2. nagoveštaj
3. sličan primer na drugom kodu
4. rešenje, uz objašnjenje

Možeš i odmah da tražiš rešenje. Tada ga posle svojim rečima objasniš, da vidimo da li je jasno.

## Plan za 20 sati

Posle četvrtog koraka, odnosno 12 sati, imaš aplikaciju koja radi sa probnim podacima. Server i bazu dodaješ tek na nešto što već radi.

- [x] **1. Postavka i provera API-ja (2 h)**

  Gotovo je kad se prazna aplikacija pokreće, kod je na GitHubu, a ti imaš sačuvan pravi odgovor API-ja i tip `Game`.
- [ ] **2. Utakmice sa probnim podacima (4 h)**

  Gotovo je kad možeš da menjaš kolo i tim, a svaka utakmica prikazuje ispravno stanje.
- [ ] **3. Forma za utisak (3 h)**

  Gotovo je kad forma ne prihvata utisak bez ocene i kad test to potvrđuje.
- [ ] **4. Dnevnik i Context (3 h)**

  Gotovo je kad filteri rade i kad izabrani tim ostaje isti na oba ekrana.
- [ ] **5. Server i baza (5 h)**

  Gotovo je kad utisak ostane sačuvan posle osvežavanja stranice, a prave utakmice stižu iz baze.
- [ ] **6. Testovi, objavljivanje i README (3 h)**

  Gotovo je kad aplikacija radi na javnom linku, a README objašnjava šta si napravio i zašto tako.

Ako vreme procuri, prvo izbaci tamnu temu, pa filter po oceni. Brisanje i izmena ostaju, jer se bez njih ne vidi ceo rad sa podacima.

## Odluke i rizici

Ovo su odluke o kojima će te verovatno pitati na intervjuu.

| Odluka | Druga mogućnost | Zašto ovako |
| --- | --- | --- |
| React i Vite | Next.js | Prvo učiš osnovni React, bez pravila koja Next.js dodaje |
| Express u TypeScriptu | C# ili Python | Isti jezik na obe strane, pa učiš jednu stvar manje |
| PostgreSQL i običan SQL | Prisma | Vežbaš SQL umesto još jednog alata |
| Server čuva utakmice u bazi | Pregledač zove API direktno | Aplikacija radi i kad API ne radi, a raspored se preuzima jednim pozivom |
| Nasumičan ID posetioca | Pravi nalozi | Prijava bi pojela previše od 20 sati |

**Rizici**

- **API nije zvaničan.** Paket [euroleague-api](https://github.com/aimon7/euroleague-api) upozorava da se adrese mogu promeniti bez najave. Zato čuvamo utakmice u bazi.
- **Tačna polja rasporeda još nisu potvrđena.** Paket ih ne opisuje do kraja, pa ih proveravamo u prvom koraku, pre nego što napišeš tip.
- **Uslovi za javno korišćenje podataka nisu pronađeni.** Zato nema logotipa i slika igrača, a u podnožju piše da projekat nije zvaničan.
- **Besplatan server može da zaspi bez poseta.** Prvo učitavanje tada traje duže, pa stranica mora da pokaže da se podaci učitavaju.
- **ID posetioca nije prava prijava.** Ko obriše podatke pregledača, gubi svoj dnevnik. Pravi nalozi su prvi kandidat za drugu verziju.
