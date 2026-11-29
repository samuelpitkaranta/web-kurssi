const menuItemsData = [
  {
    name: "Voisilmäpulla",
    description: "Pehmeä kardemummapulla, jonka keskellä on runsas voi-sokerisilmä. Leivottu aamuvarhaisella.",
    allergens: ["gluteeni", "laktoosi", "kananmuna"],
    vegan: false,
    price: "3,80 €",
    highlight: false
  },
  {
    name: "Rapea voisarvi",
    description: "Leipomomme nimikkoleivonnainen: voilla leivottu, monikerroksinen ja rapeakuorinen croissant.",
    allergens: ["gluteeni", "laktoosi", "kananmuna"],
    vegan: false,
    price: "4,20 €",
    highlight: true
  },
  {
    name: "Gluteeniton mustikkapiirakka",
    description: "Mehevä kaurapohjainen piirakka kotimaisista metsämustikoista. Valmistettu ilman kananmunaa ja pähkinää.",
    allergens: ["laktoosi"],
    vegan: false,
    price: "4,90 €",
    highlight: false
  },
  {
    name: "Vegaaninen taateli-suklaakakku",
    description: "Täyteläinen raakakakkupala ilman gluteenia, laktoosia tai kananmunaa. Sisältää hasselpähkinää.",
    allergens: ["pähkinät"],
    vegan: true,
    price: "5,50 €",
    highlight: false
  },
  {
    name: "Kaurapuuro ja marjahillo",
    description: "Haudutettu kotimainen kaurapuuro ja itsetehty vadelmahillo. Sopii kaikille allergikoille.",
    allergens: [],
    vegan: true,
    price: "6,50 €",
    highlight: false
  },
  {
    name: "Laktoositon mantelikakku",
    description: "Paahdetulla mantelilla ja vaniljakreemillä täytetty kahvikakku. Täysin laktoositon.",
    allergens: ["gluteeni", "pähkinät", "kananmuna"],
    price: "4,80 €",
    highlight: false
  }
];

const customerInfo = {
  hours: [
    { day: "Maanantai–perjantai", open: "7.30–17.00" },
    { day: "Lauantai", open: "9.00–15.00" },
    { day: "Sunnuntai", open: "Suljettu" }
  ],
  hoursNote: "Juhlapyhinä palvelemme erikseen ilmoitettujen aikataulujen mukaisesti.",
  name: "Leipomo-kahvila Voisilmä",
  address: "Keskuskatu 10, 60100 Seinäjoki",
  phone: "040 765 4321",
  phoneHref: "tel:+358407654321",
  email: "hanna@kahvilavoisilma.example",
  contactNote: "Sisäänkäynti on esteetön. Tervetuloa herkuttelemaan!"
};

const menuItemsEl = document.getElementById("menu-items");
const filterStatusEl = document.getElementById("filter-status");
const hoursEl = document.getElementById("hours-content");
const contactEl = document.getElementById("contact-content");
const formEl = document.getElementById("cake-form");
const feedbackEl = document.getElementById("form-feedback");

function cleanText(val, fallback = "") {
  if (val === null || val === undefined) return fallback;
  const str = String(val).trim();
  if (str === "null" || str === "undefined") return fallback;
  return str;
}

function getSelectedAllergens() {
  return Array.from(document.querySelectorAll('input[name="allergen"]:checked')).map((el) =>
    cleanText(el.value).toLowerCase()
  );
}

function isVeganFilterOn() {
  const veganBox = document.getElementById("filter-vegan");
  return Boolean(veganBox && veganBox.checked);
}

function getFilteredItems() {
  const excluded = getSelectedAllergens();
  const veganOnly = isVeganFilterOn();

  return menuItemsData.filter((item) => {
    if (veganOnly && item.vegan !== true) {
      return false;
    }

    const itemAllergens = Array.isArray(item.allergens)
      ? item.allergens.map((a) => cleanText(a).toLowerCase())
      : [];

    const containsExcluded = excluded.some((allergy) => itemAllergens.includes(allergy));
    return !containsExcluded;
  });
}

function renderMenu() {
  menuItemsEl.innerHTML = "";

  if (!Array.isArray(menuItemsData) || menuItemsData.length === 0) {
    filterStatusEl.textContent = "Tuotteita ei ole saatavilla.";
    return;
  }

  const visibleItems = getFilteredItems();

  if (visibleItems.length === 0) {
    filterStatusEl.textContent = "Valituilla suodattimilla ei löytynyt sopivia tuotteita (0 tuotetta).";
    return;
  }

  filterStatusEl.textContent = `Näytetään ${visibleItems.length} tuotetta (${menuItemsData.length} yhteensä).`;

  for (const item of visibleItems) {
    const article = document.createElement("article");
    if (item.highlight) {
      article.classList.add("highlight");
    }

    const titleText = cleanText(item.name, "Nimetön tuote");
    const h3 = document.createElement("h3");
    h3.textContent = titleText;
    article.appendChild(h3);

    const descText = cleanText(item.description);
    if (descText) {
      const pDesc = document.createElement("p");
      pDesc.textContent = descText;
      article.appendChild(pDesc);
    }

    const allergensList = Array.isArray(item.allergens)
      ? item.allergens.map((a) => cleanText(a)).filter(Boolean)
      : [];

    const pAllergens = document.createElement("p");
    pAllergens.className = "allergens";
    pAllergens.textContent =
      allergensList.length > 0
        ? `Sisältää: ${allergensList.join(", ")}`
        : "Ei sisällä yleisimpiä allergeeneja";
    article.appendChild(pAllergens);

    if (item.vegan === true) {
      const pVegan = document.createElement("p");
      pVegan.className = "vegan-tag";
      pVegan.textContent = "Vegaaninen";
      article.appendChild(pVegan);
    }

    const priceText = cleanText(item.price);
    if (priceText) {
      const pPrice = document.createElement("p");
      pPrice.className = "price";
      pPrice.textContent = priceText;
      article.appendChild(pPrice);
    }

    menuItemsEl.appendChild(article);
  }
}

function renderCustomerInfo() {
  hoursEl.innerHTML = "";
  const table = document.createElement("table");
  const caption = document.createElement("caption");
  caption.textContent = "Leipomo-kahvila Voisilmän aukioloajat";
  table.appendChild(caption);

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  const thDay = document.createElement("th");
  thDay.scope = "col";
  thDay.textContent = "Päivä";
  const thOpen = document.createElement("th");
  thOpen.scope = "col";
  thOpen.textContent = "Avoinna";
  headRow.appendChild(thDay);
  headRow.appendChild(thOpen);
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  for (const row of customerInfo.hours) {
    const tr = document.createElement("tr");
    const tdDay = document.createElement("td");
    tdDay.textContent = cleanText(row.day);
    const tdOpen = document.createElement("td");
    tdOpen.textContent = cleanText(row.open);
    tr.appendChild(tdDay);
    tr.appendChild(tdOpen);
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  hoursEl.appendChild(table);

  const noteP = document.createElement("p");
  noteP.textContent = cleanText(customerInfo.hoursNote);
  hoursEl.appendChild(noteP);

  contactEl.innerHTML = "";
  const address = document.createElement("address");
  address.innerHTML = `${cleanText(customerInfo.name)}<br>${cleanText(customerInfo.address)}<br>`;

  const telLink = document.createElement("a");
  telLink.href = cleanText(customerInfo.phoneHref);
  telLink.textContent = cleanText(customerInfo.phone);

  const mailLink = document.createElement("a");
  mailLink.href = `mailto:${cleanText(customerInfo.email)}`;
  mailLink.textContent = cleanText(customerInfo.email);

  address.appendChild(telLink);
  address.appendChild(document.createElement("br"));
  address.appendChild(mailLink);
  contactEl.appendChild(address);

  const contactNoteP = document.createElement("p");
  contactNoteP.textContent = cleanText(customerInfo.contactNote);
  contactEl.appendChild(contactNoteP);
}

document.querySelectorAll('input[name="allergen"], input[name="vegan"]').forEach((input) => {
  input.addEventListener("change", renderMenu);
});

function setFieldError(id, message) {
  const el = document.getElementById(id);
  if (el) el.textContent = message;
}

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  setFieldError("err-name", "");
  setFieldError("err-phone", "");
  setFieldError("err-date", "");
  setFieldError("err-size", "");
  setFieldError("err-details", "");
  feedbackEl.textContent = "";

  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const date = document.getElementById("pickup-date").value.trim();
  const size = document.getElementById("cake-size").value.trim();
  const details = document.getElementById("cake-details").value.trim();

  let hasError = false;

  if (!name) {
    setFieldError("err-name", "Nimi on pakollinen.");
    hasError = true;
  }
  if (!phone || phone.length < 5) {
    setFieldError("err-phone", "Syötä toimiva puhelinnumero tilauksen vahvistamista varten.");
    hasError = true;
  }
  if (!date) {
    setFieldError("err-date", "Valitse toivottu noutopäivä.");
    hasError = true;
  }
  if (!size) {
    setFieldError("err-size", "Valitse kakun koko.");
    hasError = true;
  }
  if (!details) {
    setFieldError("err-details", "Kerro kakun maku ja mahdolliset erityisruokavaliot.");
    hasError = true;
  }

  if (hasError) {
    feedbackEl.textContent = "Lomakkeessa on puutteita tai virheitä. Tarkista merkityt kentät.";
    feedbackEl.focus();
    return;
  }

  feedbackEl.textContent = `Tilauspyyntö vastaanotettu (${name}, nouto ${date}, ${size}). Vahvistamme tilauksen puhelimitse numeroon ${phone}.`;
  feedbackEl.focus();
  formEl.reset();
});

renderCustomerInfo();
renderMenu();