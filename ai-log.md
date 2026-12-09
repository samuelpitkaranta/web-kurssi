# Tekoälyn käytön loki – Leipomo-kahvila Voisilmä

## Yleiskuvaus
Olen käyttänyt tekoälyä apuvälineenä Leipomo-kahvila Voisilmän (`CUSTOMER = 7`) verkkosivun kehityksessä, rakenteen jäsentämisessä, virheenratkaisussa sekä sisällön viimeistelyssä. Varsinaisen toteutuksen, tiedostojen hallinnan, testauksen ja julkaisun olen tehnyt itse.

---

## Työvaiheet ja tekoälyn rooli

### 1. Sivun rakenne, rajapinta ja suodatus
- **Oma työ:** Rakensin ja kokosin sivuston rakenteen (`index.html`, `style.css`, `src/config.js`, `src/api.js`, `src/format.js`, `src/render.js`, `src/main.js`), yhdistin asiakaskohtaisen rajapinnan (`customer=7`) sekä toteutin allergeeni- ja vegaanisuodatuksen ja kakkutilauslomakkeen.
- **Tekoälyn apu:** Sparrasin rajapintakutsujen virheenkäsittelyä (mm. `429`-tilanteen uudelleenyritykset) ja tarkistin reunatapauksia tekstin ja hintojen muotoilussa.

### 2. Suorituskyky, saavutettavuus, SEO ja virhesivut
- **Oma työ:** Toteutin etusivun perusnavigaation ja varasisällön, lisäsin kuvien mitat ja laiskalatauksen (`loading="lazy"`), huomioin `prefers-reduced-motion`-asetuksen, toteutin Kanerva-värimaailman (`#301934`, `#f8f5fa`, `#c9971a`), lisäsin metatiedot, Open Graph -tunnisteet, faviconin, `robots.txt`-, `sitemap.xml`- ja `404.html`-tiedostot sekä mittasin sivun koon ja täytin `performance.md`-raportin.
- **Tekoälyn apu:** Auttoi jäsentämään tarkistuslistan kohdat, ehdotti ratkaisuja suorituskyky- ja saavutettavuusparannuksiin sekä toimi tukena pohjien muotoilussa.

### 3. Uutisosio ja luettujen uutisten tallennus
- **Oma työ:** Lisäsin etusivulle `#news`-osion, yhdistin `/news?customer=7&lang=fi`-rajapinnan, rajadin näkymän kolmeen tuoreimpaan uutiseen, muotoilin päivämäärät muotoon `7.12.2026`, varmistin erikoismerkkien (kuten `&`) säilymisen sellaisenaan ja toteutin luetun tilan tallennuksen `localStorage`-muistiin.
- **Tekoälyn apu:** Auttoi hahmottelemaan `localStorage`-logiikan luettujen uutisten tunnistamiseen sekä varmistamaan, että uutisosion vikatilanne ei vaikuta muun etusivun toimintaan.

### 4. Kehitysympäristö ja Git-työnkulku
- **Oma työ:** Ajoin build- ja testikomennot, ratkaisin paikalliset ympäristöhaasteet sekä tein commitit, tagit ja pushit GitHubiin ja tarkistin toiminnan selaimessa.
- **Tekoälyn apu:** Auttoi selvittämään Windowsin PowerShellin suoritusrajoitukseen ja välimuistiin liittyviä tilanteita.

---

## Omat havainnot ja tarkistukset
- **Päivämäärät:** [lisää työpäivien päivämäärät, esim. joulukuu 2026]
- **Testaus:** Tarkistin sivun toiminnan selaimessa (mm. uutisten merkitseminen luetuksi ja sivun uudelleenlataus, suodattimet, aukioloajat, lomake sekä linkit).
- **Oma arvio:** Tekoäly nopeutti yksittäisten ratkaisujen vertailua ja koodin läpikäyntiä, mutta lopulliset ratkaisut ja niiden toimivuuden varmistaminen jäivät omalle vastuulleni.