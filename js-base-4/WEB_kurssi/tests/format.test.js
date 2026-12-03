// Unit tests for src/format.js, run by Vitest:  npm test
//
// A test = a small program that calls your code and checks the answer.
//   test('what should happen', () => { expect(actual).toBe(expected); });

import { describe, test, expect } from 'vitest';
import { formatPrice, formatDiets, statusText } from '../src/format.js';

describe('formatPrice', () => {
  test('shows euros with two decimals', () => {
    expect(formatPrice(3.5)).toBe('€3.50');
  });

  test('says "Ask at the counter" when the price is missing', () => {
    expect(formatPrice(null)).toBe('Ask at the counter');
  });

  // STEP 4: write the test for a free item here. What should formatPrice(0) show?
});

describe('formatDiets', () => {
  test('joins the diets with commas', () => {
    expect(formatDiets(['vegan', 'gluten-free'])).toBe('vegan, gluten-free');
  });

  // STEP 4: what if diets is missing (undefined)?
});

describe('statusText', () => {
  test('says how many are shown', () => {
    expect(statusText({ shown: 6, total: 14, query: '' })).toBe('Showing 6 of 14.');
  });

  // STEP 4: an empty search result. What should it say for query 'pizza'?
});
