import { PAGE_SIZE } from './config.js';
import { apiUrl, getWithRetry } from './api.js';
import { cleanText } from './format.js';
import { makeCard, extractItemAllergens, isItemVegan, renderCustomerDetails } from './render.js';

const FALLBACK_ITEMS = [
  {
    name: 'Voisilmäpulla',
    description: 'Pehmeä kardemummapulla, jonka keskellä on runsas voi-sokerisilmä.',
    allergens: ['gluteeni', 'laktoosi', 'kananmuna'],
    vegan: false,
    price: 3.8,
  },
  {
    name: 'Vegaaninen taateli-suklaakakku',
    description: 'Täyteläinen raakakakkupala ilman gluteenia, laktoosia tai kananmunaa.',
    allergens: ['pähkinät'],
    vegan: true,
    price: 5.5,
  },
  {
    name: 'Kaurapuuro ja marjahillo',
    description: 'Haudutettu kotimainen kaurapuuro ja itsetehty vadelmahillo.',
    allergens: [],
    vegan: true,
    price: 6.5,
  },
];

const els = {
  special: document.querySelector('#special'),
  menuStatus: document.querySelector('#menu-tila'),
  menuList: document.querySelector('#menu-lista'),
  moreBtn: document.querySelector('#nayta-lisaa-btn'),
  customerStatus: document.querySelector('#asiakastiedot-tila'),
  customerContent: document.querySelector('#asiakastiedot-sisalto'),
  form: document.querySelector('#kakkulomake'),
  feedback: document.querySelector('#lomake-viesti'),
};

let allLoadedItems = [];
let nextCursor = null;
let totalItemsCount = null;
let isLoadingMenu = false;

function setStatus(el, text, type = 'info') {
  if (!el) return;
  if (!text) {
    el.textContent = '';
    el.hidden = true;
    el.className = 'status-msg';
    return;
  }
  el.textContent = text;
  el.hidden = false;
  el.className = 'status-msg';
  if (type === 'error') el.classList.add('status-error');
  if (type === 'ok') el.classList.add('status-ok');
}

function getSelectedAllergens() {
  return Array.from(document.querySelectorAll('input[name="allergen"]:checked')).map((el) =>
    cleanText(el.value).toLowerCase()
  );
}

function isVeganFilterOn() {
  const veganBox = document.querySelector('#suodatin-vegaaninen');
  return Boolean(veganBox && veganBox.checked);
}

function getFilteredItems(items) {
  const excluded = getSelectedAllergens();
  const veganOnly = isVeganFilterOn();

  return items.filter((item) => {
    if (veganOnly && !isItemVegan(item)) {
      return false;
    }
    const itemAllergens = extractItemAllergens(item);
    return !excluded.some((allergy) => itemAllergens.includes(allergy));
  });
}

function renderMenu({ isFallback = false } = {}) {
  els.menuList.replaceChildren();

  if (allLoadedItems.length === 0) {
    setStatus(els.menuStatus, 'Valikoimassa ei ole tällä hetkellä tuotteita (0 tuotetta).', 'info');
    els.moreBtn.hidden = nextCursor == null;
    return;
  }

  const visibleItems = getFilteredItems(allLoadedItems);

  if (visibleItems.length === 0) {
    setStatus(
      els.menuStatus,
      'Valituilla suodattimilla ei löytynyt sopivia tuotteita (0 tuotetta).',
      'info'
    );
    els.moreBtn.hidden = nextCursor == null;
    return;
  }

  if (isFallback) {
    setStatus(
      els.menuStatus,
      `Yhteys rajapintaan katkesi — näytetään varavalikoima (${visibleItems.length} tuotetta).`,
      'error'
    );
  } else {
    const totalLabel =
      typeof totalItemsCount === 'number'
        ? `${allLoadedItems.length} / ${totalItemsCount} ladattu`
        : `${allLoadedItems.length} ladattu`;
    setStatus(
      els.menuStatus,
      `Näytetään ${visibleItems.length} tuotetta (${totalLabel}).`,
      'info'
    );
  }

  els.menuList.append(...visibleItems.map(makeCard));
  els.moreBtn.hidden = nextCursor == null;
}

async function loadMenu({ more = false } = {}) {
  if (isLoadingMenu) return;
  isLoadingMenu = true;
  els.moreBtn.disabled = true;

  if (!more) {
    allLoadedItems = [];
    nextCursor = null;
    totalItemsCount = null;
  }

  setStatus(els.menuStatus, 'Ladataan…', 'info');
  els.menuList.setAttribute('aria-busy', 'true');

  try {
    const url = apiUrl('/items', {
      limit: PAGE_SIZE,
      cursor: more ? nextCursor : null,
    });
    const page = await getWithRetry(url, {
      onWait: (s) =>
        setStatus(els.menuStatus, `Palvelin on ruuhkautunut (429). Yritetään uudelleen ${s} s kuluttua…`, 'info'),
    });

    const newItems = Array.isArray(page?.items) ? page.items : [];
    allLoadedItems = more ? allLoadedItems.concat(newItems) : newItems;
    nextCursor = page?.next ?? null;
    if (typeof page?.total === 'number') {
      totalItemsCount = page.total;
    }

    renderMenu();
  } catch (error) {
    if (!more) {
      allLoadedItems = FALLBACK_ITEMS;
      nextCursor = null;
      renderMenu({ isFallback: true });
    } else {
      setStatus(
        els.menuStatus,
        'Lisätuotteiden lataaminen epäonnistui. Yritä hetken kuluttua uudelleen.',
        'error'
      );
    }
    els.moreBtn.hidden = nextCursor == null;
  } finally {
    isLoadingMenu = false;
    els.moreBtn.disabled = false;
    els.menuList.removeAttribute('aria-busy');
  }
}

async function loadCustomerInfo() {
  setStatus(els.customerStatus, 'Ladataan…', 'info');

  try {
    const cafe = await getWithRetry(apiUrl('/customer'), {
      onWait: (s) =>
        setStatus(els.customerStatus, `Palvelin on ruuhkautunut (429). Yritetään uudelleen ${s} s kuluttua…`, 'info'),
    });

    setStatus(els.customerStatus, '', 'info');

    const specialText = cleanText(cafe?.special);
    if (els.special && specialText) {
      els.special.textContent = specialText;
    }

    renderCustomerDetails(els.customerContent, cafe);
  } catch (error) {
    setStatus(
      els.customerStatus,
      'Ajantasaisten tietojen haku epäonnistui — näytetään perusaukioloajat.',
      'error'
    );
  }
}

document.querySelectorAll('input[name="allergen"], input[name="vegan"]').forEach((input) => {
  input.addEventListener('change', () => renderMenu());
});

els.moreBtn.addEventListener('click', () => {
  if (nextCursor != null) {
    loadMenu({ more: true });
  }
});

function setFieldError(id, message) {
  const el = document.getElementById(id);
  if (el) el.textContent = message;
}

els.form.addEventListener('submit', (e) => {
  e.preventDefault();

  setFieldError('err-name', '');
  setFieldError('err-phone', '');
  setFieldError('err-date', '');
  setFieldError('err-details', '');
  setStatus(els.feedback, '', 'info');

  const name = document.getElementById('tilaaja-nimi').value.trim();
  const phone = document.getElementById('tilaaja-puhelin').value.trim();
  const date = document.getElementById('juhla-paiva').value.trim();
  const details = document.getElementById('kakku-tiedot').value.trim();

  let hasError = false;

  if (!name) {
    setFieldError('err-name', 'Nimi on pakollinen.');
    hasError = true;
  }
  if (!phone || phone.length < 5) {
    setFieldError('err-phone', 'Syötä toimiva puhelinnumero tilauksen vahvistamista varten.');
    hasError = true;
  }
  if (!date) {
    setFieldError('err-date', 'Valitse toivottu päivämäärä.');
    hasError = true;
  }
  if (!details) {
    setFieldError('err-details', 'Kerro kakun toiveet ja henkilömäärä.');
    hasError = true;
  }

  if (hasError) {
    setStatus(
      els.feedback,
      'Lomakkeessa on puutteita tai virheitä. Tarkista merkityt kentät.',
      'error'
    );
    els.feedback.focus();
    return;
  }

  setStatus(
    els.feedback,
    `Tilauspyyntö vastaanotettu (${name}, päivämäärä ${date}). Vahvistamme tilauksen puhelimitse numeroon ${phone}.`,
    'ok'
  );
  els.feedback.focus();
  els.form.reset();
});

loadCustomerInfo();
loadMenu();