import { cleanText, formatPrice } from './format.js';

const ALLERGEN_LABELS = {
  gluten: 'gluteeni',
  gluteeni: 'gluteeni',
  lactose: 'laktoosi',
  laktoosi: 'laktoosi',
  milk: 'laktoosi',
  nuts: 'pähkinät',
  pähkinät: 'pähkinät',
  egg: 'kananmuna',
  eggs: 'kananmuna',
  kananmuna: 'kananmuna',
};

export function extractItemAllergens(item) {
  const raw = Array.isArray(item?.allergens) ? item.allergens : [];
  return raw
    .map((a) => cleanText(a).toLowerCase())
    .filter(Boolean)
    .map((a) => ALLERGEN_LABELS[a] || a);
}

export function isItemVegan(item) {
  if (item?.vegan === true) return true;
  const diets = Array.isArray(item?.diets) ? item.diets : [];
  return diets.some((d) => {
    const val = cleanText(d).toLowerCase();
    return val === 'vegan' || val === 'vegaaninen';
  });
}

export function makeCard(item) {
  const article = document.createElement('article');
  article.className = 'item-card';

  const imgUrl = cleanText(item?.image);
  if (imgUrl) {
    const img = document.createElement('img');
    img.src = imgUrl;
    img.alt = cleanText(item?.name, 'Tuotekuva');
    img.width = 480;
    img.height = 360;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', () => img.remove());
    article.appendChild(img);
  }

  const h3 = document.createElement('h3');
  h3.textContent = cleanText(item?.name, 'Nimetön tuote');
  article.appendChild(h3);

  const desc = cleanText(item?.description);
  if (desc) {
    const pDesc = document.createElement('p');
    pDesc.textContent = desc;
    article.appendChild(pDesc);
  }

  const allergens = extractItemAllergens(item);
  const pAllergens = document.createElement('p');
  pAllergens.className = 'allergens';
  pAllergens.textContent =
    allergens.length > 0
      ? `Sisältää: ${allergens.join(', ')}`
      : 'Ei sisällä yleisimpiä allergeeneja';
  article.appendChild(pAllergens);

  if (isItemVegan(item)) {
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = 'Vegaaninen';
    article.appendChild(badge);
  }

  const pPrice = document.createElement('p');
  pPrice.className = 'price';
  pPrice.textContent = formatPrice(item?.price);
  article.appendChild(pPrice);

  return article;
}

export function renderCustomerDetails(container, cafe) {
  container.replaceChildren();

  const hours = Array.isArray(cafe?.hours) ? cafe.hours : [];
  if (hours.length > 0) {
    const table = document.createElement('table');
    const caption = document.createElement('caption');
    caption.textContent = 'Leipomo-kahvila Voisilmän aukioloajat';
    table.appendChild(caption);

    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    const thDay = document.createElement('th');
    thDay.scope = 'col';
    thDay.textContent = 'Päivä';
    const thOpen = document.createElement('th');
    thOpen.scope = 'col';
    thOpen.textContent = 'Avoinna';
    headRow.append(thDay, thOpen);
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    for (const h of hours) {
      const day = cleanText(h?.days || h?.day);
      const openTime = cleanText(h?.open);
      const closeTime = cleanText(h?.close);
      const note = cleanText(h?.note);
      if (!day && !openTime && !note) continue;

      const tr = document.createElement('tr');
      const tdDay = document.createElement('td');
      tdDay.textContent = day;
      const tdOpen = document.createElement('td');
      tdOpen.textContent = openTime ? (closeTime ? `${openTime}–${closeTime}` : openTime) : note;
      tr.append(tdDay, tdOpen);
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    container.appendChild(table);
  }

  const hoursNote = cleanText(cafe?.hoursNote || cafe?.note);
  if (hoursNote) {
    const pNote = document.createElement('p');
    pNote.textContent = hoursNote;
    container.appendChild(pNote);
  }

  const company = cleanText(cafe?.company || cafe?.name, 'Leipomo-kahvila Voisilmä');
  const addressText = cleanText(cafe?.address);
  const phone = cleanText(cafe?.phone);
  const email = cleanText(cafe?.email);

  if (company || addressText || phone || email) {
    const addressEl = document.createElement('address');
    const strong = document.createElement('strong');
    strong.textContent = company;
    addressEl.appendChild(strong);
    addressEl.appendChild(document.createElement('br'));

    if (addressText) {
      addressEl.appendChild(document.createTextNode(addressText));
      addressEl.appendChild(document.createElement('br'));
    }

    if (phone) {
      const telLink = document.createElement('a');
      telLink.href = `tel:${phone.replace(/\s+/g, '')}`;
      telLink.textContent = phone;
      addressEl.appendChild(telLink);
      addressEl.appendChild(document.createElement('br'));
    }

    if (email) {
      const mailLink = document.createElement('a');
      mailLink.href = `mailto:${email}`;
      mailLink.textContent = email;
      addressEl.appendChild(mailLink);
    }

    container.appendChild(addressEl);
  }
}