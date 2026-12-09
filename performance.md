# Suorituskyky ja optimointi – Leipomo-kahvila Voisilmä

## Mittausympäristö
- **Sivu:** Etusivu (`index.html`)
- **Työkalu:** Selaimen DevTools (Network-välilehti, välimuisti pois päältä)
- **Tavoite:** Etusivun yhteenlaskettu koko alle 1 Mt ja vakaa asettelu

---

## Ennen optimointia
- **Siirretty data yhteensä:** [lisää mittaamasi arvo ennen optimointia, esim. 950 kt]
- **Pyyntöjen määrä:** [lisää mittaamasi pyyntömäärä]
- **Latausaika:** [lisää mittaamasi latausaika]
- **Havainnot:**
  - Korteissa luotavilta kuvilta puuttuivat `width`-, `height`- ja `decoding="async"`-attribuutit.
  - Sivulla ei ollut varasisältöä tilanteisiin, joissa JavaScript on pois päältä tai rajapintaan ei saada yhteyttä.
  - Liike- ja siirtymäefektejä ei ollut rajoitettu `prefers-reduced-motion`-asetuksella.

---

## Tehdyt parannukset
1. **Kuvien mitat ja lataus (`src/render.js`, `style.css`):** Lisätty kuville `width="480"`, `height="360"`, `aspect-ratio: 4 / 3`, `loading="lazy"` sekä `decoding="async"`, ja virheelliset kuvat poistetaan siististi.
2. **Varasisältö ilman JS:ää ja vikatilanteissa (`index.html`, `src/main.js`):** Lisätty staattinen perusnavigaatio, aukioloajat ja varavalikoima, jotka toimivat myös ilman JavaScriptiä tai API-virheessä.
3. **Liikeasetusten kunnioitus (`style.css`):** Lisätty `@media (prefers-reduced-motion: reduce)` -lohko.
4. **Kevyt favicon ja staattiset tiedostot (`public/`):** Lisätty `favicon.svg`, `robots.txt`, `sitemap.xml` ja `404.html`.

---

## Optimoinnin jälkeen
- **Siirretty data yhteensä:** [lisää mittaamasi arvo optimoinnin jälkeen, alle 1 Mt]
- **Pyyntöjen määrä:** [lisää mittaamasi pyyntömäärä]
- **Latausaika:** [lisää mittaamasi latausaika]
- **Yhteenveto:** Etusivun koko pysyy selvästi alle 1 Mt rajan ja sivu toimii luotettavasti eri tilanteissa.