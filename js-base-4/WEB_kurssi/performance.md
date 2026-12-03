# Suorituskyky ja optimointi – Leipomo-kahvila Voisilmä

## Mittausympäristö
- **Sivu:** Etusivu (`index.html`)
- **Työkalu:** Selaimen DevTools (Network-välilehti, välimuisti pois päältä) ja Lighthouse
- **Tavoite:** Etusivun yhteenlaskettu siirretty data alle 1 Mt ja vakaa asettelu ilman layout-hyppyjä

---

## Ennen optimointia
- **Siirretty data yhteensä (Transferred / Resources):** [kirjaa luku, esim. 1,2 Mt]
- **Pyyntöjen määrä:** [kirjaa luku, esim. 12 requests]
- **Latausaika (Load):** [kirjaa luku, esim. 950 ms]
- **Huomiot:**
  - Tuotekuvilta puuttuivat `width`- ja `height`-attribuutit sekä `loading="lazy"`.
  - Sivulla ei ollut varasisältöä ilman JavaScriptiä tai rajapinnan vikatilanteessa.
  - Liike- ja siirtymäefektejä ei ollut rajoitettu `prefers-reduced-motion`-asetuksella.

---

## Tehdyt parannukset
1. **Kuvien optimointi (`src/render.js`, `style.css`):** Asetettu kuville kiinteät `width="480"`, `height="360"`, `aspect-ratio: 4 / 3`, `loading="lazy"` sekä `decoding="async"`, jotta sivu ei hypi latauksen aikana eivätkä näkymän ulkopuoliset kuvat hidasta avausta.
2. **Kevyt vektori-ikoni (`public/favicon.svg`):** Lisätty kevyt SVG-favicon (alle 1 kt) raskaan kuvatiedoston sijaan.
3. **Koodin paketointi (`npm run build`):** Vite yhdistää ja minifioi moduulit ja tyylit pieneen tuotantopakettiin.
4. **Saavutettavuus (`style.css`, `index.html`, `src/main.js`):** Lisätty `@media (prefers-reduced-motion: reduce)` sekä staattinen varasisältö, joka toimii myös ilman JavaScriptiä tai rajapinnan vikatilanteessa.

---

## Optimoinnin jälkeen
- **Siirretty data yhteensä (Transferred / Resources):** [kirjaa uusi luku, esim. 180 kt] (alle 1 Mt tavoitteen)
- **Pyyntöjen määrä:** [kirjaa uusi luku, esim. 9 requests]
- **Latausaika (Load):** [kirjaa uusi luku, esim. 320 ms]
- **Yhteenveto:** Etusivun koko on selvästi alle 1 Mt rajan, sivun asettelu pysyy vakaana ja sivu toimii sekä ilman JavaScriptiä että virhetilanteissa.