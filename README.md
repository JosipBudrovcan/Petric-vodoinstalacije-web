# Petrić Vodoinstalacije - Web aplikacija

## 1. Naslov i opis

Web aplikacija izrađena za obrt **Petrić Vodoinstalacije** specijaliziran za:
- sanaciju kanalizacije epoxy smolom bez iskopa,
- krunsko bušenje,
- profesionalno odštopavanje.

Aplikacija služi kao moderna prezentacijska stranica koja korisnicima omogućuje pregled usluga, detaljne informacije o svakoj usluzi, brz kontakt putem validirane forme te odgovore na često postavljena pitanja. Dizajn je u potpunosti responzivan i prilagođen svim veličinama zaslona (od 360px do 1200px+).

Projekt je izrađen kao **SPA (Single Page Application)** koristeći **React 18** i **Vite**, s vlastitom **Slider komponentom** implementiranom bez vanjskih biblioteka poput Swiper.js.

## 2. Tech stack

- **React 18** – komponentna arhitektura
- **React Router v6** – navigacija bez reloada (SPA)
- **Vite** – build alat i development server
- **CSS** (plain CSS) – stiliziranje, responzivnost
- **JavaScript (ES6+)** – logika i interaktivnost
- **Git** – verzioniranje koda

### Posebno: Custom Slider komponenta
Umjesto vanjske biblioteke (npr. Swiper.js), implementirana je **vlastita Slider komponenta** (`src/components/Slider.jsx`) koja omogućuje:
- prikaz slika/referenci u nizu,
- automatsko ili ručno listanje (strelicama/točkama),
- responzivno ponašanje na mobilnim uređajima,
- potpunu kontrolu nad stilovima i logikom bez dodatnih ovisnosti.

Time je smanjen broj vanjskih paketa i zadržana puna kontrola nad ponašanjem komponente.

## 3. Features

### Stranice
- **Naslovnica (Home)** – hero sekcija s CTA gumbom, istaknute usluge i slider s referencama
- **Usluge (Services)** – krunovsko bušenje, sanacija epoxy smolom i odštopavanje
- **Kontakt (Contact)** – obrazac s validacijom
- **F.A.Q. (FAQ)** – accordion s najčešćim pitanjima

### Funkcionalnosti
- Responzivan dizajn (mobile-first)
- Sticky header s hamburger menijem za ≤768px
- Aktivna ruta označena u navigaciji (`NavLink`)
- Pretraga usluga po nazivu (case-insensitive)
- Filtriranje po kategoriji i sortiranje
- Validacija kontakt forme (ime, email, tema, poruka, privola) s prikazom grešaka
- FAQ accordion (samo jedno pitanje otvoreno u trenutku)
- **Custom Slider komponenta** za prikaz slika/referenci (bez Swiper.js)
- Hover i fokus stilovi za bolje korisničko iskustvo

### Poznata ograničenja
- Podaci o uslugama su mock (dummy) i nalaze se u `src/constants.jsx`.
- Nema administracijskog sučelja za upravljanje sadržajem.

## 4. Process

Projekt je razvijen u nekoliko faza:

1. **Inicijalizacija projekta** – postavljanje Vite + React okruženja, inicijalizacija Git repozitorija.
2. **Dizajn projekta** - Inicijalni dizajn i itercaije u Figmi
3. **Globalni layout** – izrada Header i Footer komponenti, postavljanje routinga.
4. **Mock podaci** – kreiranje datoteke `constants.jsx` s podacima o uslugama.
5. **Razvoj komponenti** – Banner, ServiceCard, Accordion, ContactForm, **Slider**.
6. **Izrada stranica** – Home, About, Categories, Services, ServiceDetails, Contact, FAQ.
7. **Responzivnost** – prilagodba svih elemenata za mobilne uređaje i tablete.
8. **Validacija forme** – implementacija provjera i prikaza grešaka.
9. **UX poboljšanja** – hover efekti, fokus stilovi, sticky CTA.

## 5. How to run project

### Preduvjeti
- Node.js (verzija 18 ili novija)
- npm ili yarn

### Pokretanje u razvojnom okruženju
```bash
# Klonirajte repozitorij
git clone [URL repozitorija]
cd petric-epoxy-app

# Instalirajte ovisnosti
npm install

# Pokrenite razvojni server
npm run dev
