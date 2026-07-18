# Festival Jackpot

Eine kleine mobile Spaß-Webseite für einen QR-Code auf einem Festival-Pullover.

## Dateien

- `index.html`
- `style.css`
- `script.js`

## GitHub Pages aktivieren

1. Lade die drei Dateien in dein Repository `festival-jackpot`.
2. Öffne im Repository **Settings**.
3. Wähle links **Pages**.
4. Unter **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Ordner: **/(root)**
5. Tippe auf **Save**.
6. Warte ungefähr 1–3 Minuten.

Deine Adresse lautet anschließend normalerweise:

`https://DEIN-BENUTZERNAME.github.io/festival-jackpot/`

Bei deinem Benutzernamen wäre das voraussichtlich:

`https://peicki.github.io/festival-jackpot/`

## Wichtig beim Hochladen einer ZIP-Datei

GitHub entpackt ZIP-Dateien nicht automatisch. Entpacke die ZIP zuerst auf deinem Handy und wähle dann
`index.html`, `style.css` und `script.js` gemeinsam zum Hochladen aus.

## Anpassungen

Die Preise stehen in `script.js` im Bereich `const prizes = [...]`.

Das Gewinnerfeld ist fest auf:

`const winningIndex = 7;`

Index 7 ist das Feld „HIGH FIVE“.
