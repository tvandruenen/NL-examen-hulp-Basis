# TaalSterk — Oefenapp Nederlands (vmbo-basis)

Interactieve, Nederlandstalige oefenapp waarmee een leerling van vmbo-basis stap voor stap kan oefenen voor het examen Nederlands.

- **Geen server of API-sleutel nodig:** de app werkt volledig als statische website (`index.html`, CSS en JavaScript).
- **Lokale opslag:** alle voortgang wordt alleen lokaal in de browser van de leerling opgeslagen (`localStorage`). Er is geen account of login nodig.
- **Geschikt voor GitHub Pages:** alle bestandspaden zijn relatief (`./`), zodat de app ook werkt op een adres met een repositorynaam in het pad (zoals `https://jouwnaam.github.io/taalsterk/`).

---

## Zo zet je de app op GitHub en schakel je GitHub Pages in

Je kunt op twee makkelijke manieren publiceren. **Manier 1** is het snelst als je alleen bestanden wilt uploaden via de browser.

### Stap 1: Nieuwe repository aanmaken op GitHub
1. Log in op [github.com](https://github.com) met een gratis account.
2. Klik rechtsboven op het **+** icoon en kies **New repository**.
3. Geef de repository een korte naam, bijvoorbeeld `taalsterk-nederlands`.
4. Kies **Public** (nodig voor gratis GitHub Pages) en klik op **Create repository**.

### Stap 2: Bestanden uploaden (Manier 1 — via de browser, zonder programma’s)
In de map `docs/` staat de volledige, kant-en-klare statische website (`index.html`, losse CSS- en JS-bestanden in `assets/`, en `.nojekyll`).

1. Open je nieuwe repository op GitHub en klik op **uploading an existing file**.
2. Je kunt kiezen:
   - **Optie A (heel makkelijk):** sleep de hele inhoud van het project (inclusief de map `docs/`) naar GitHub en klik op **Commit changes**.
   - **Optie B (alleen de website-bestanden):** open op je computer de map `docs/` en sleep **de bestanden uit die map** (`index.html`, `.nojekyll` en de map `assets/`) direct in de hoofdmap van je repository. Klik op **Commit changes**.

### Stap 3: GitHub Pages inschakelen
1. Ga in je repository bovenaan naar **Settings** (Instellingen).
2. Klik in het menu links op **Pages**.
3. Kies bij **Build and deployment → Source** voor:
   - **Deploy from a branch**
4. Kies bij **Branch**:
   - Branch: `main`
   - Folder:
     - kies **`/docs`** als je het hele project hebt geüpload (Optie A);
     - kies **`/ (root)`** als je alleen de inhoud van de map `docs/` hebt geüpload (Optie B).
5. Klik op **Save**.

Na ongeveer 1 à 2 minuten verschijnt bovenaan dezelfde pagina de link naar jouw live website, bijvoorbeeld:
`https://jouwnaam.github.io/taalsterk-nederlands/`

---

## Alternatief (Manier 2 — automatisch bouwen met GitHub Actions)

Als je de broncode (`src/`, `package.json`, `.github/workflows/deploy-pages.yml`) op GitHub zet:
1. Ga naar **Settings → Pages**.
2. Kies bij **Source** voor **GitHub Actions**.
3. De meegeleverde workflow bouwt automatisch de nieuwste versie en zet die online.

---

## Zelf aanpassingen doen (optioneel, voor op je eigen computer)

Wil je later teksten of vragen aanpassen en de map `docs/` opnieuw aanmaken?

```bash
npm install --legacy-peer-deps
npm run build:pages
```

Daarmee wordt de map `docs/` automatisch bijgewerkt met een nieuwe `index.html` en bijbehorende CSS- en JavaScript-bestanden.
