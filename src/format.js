// Turning data into text. Pure functions: same input, same output, no page,
// no network. These are the easiest code in the world to test (STEP 4).

const euros = new Intl.NumberFormat('fi-FI', { style: 'currency', currency: 'EUR' });

export function cleanText(val, fallback = '') {
  if (val === null || val === undefined) return fallback;
  const str = String(val).trim();
  if (!str || str.toLowerCase() === 'null' || str.toLowerCase() === 'undefined') {
    return fallback;
  }
  return str;
}

export function formatPrice(price) {
  if (price === null || price === undefined || price === '') return 'Kysy hintaa tiskiltä';
  if (typeof price === 'number' && !Number.isNaN(price)) {
    return euros.format(price);
  }
  const str = cleanText(price);
  if (!str) return 'Kysy hintaa tiskiltä';
  const num = Number(str.replace(',', '.'));
  if (!Number.isNaN(num)) {
    return euros.format(num);
  }
  return str;
}

export function formatDiets(diets) {
  return (Array.isArray(diets) ? diets : [])
    .map((d) => cleanText(d))
    .filter(Boolean)
    .join(', ');
}