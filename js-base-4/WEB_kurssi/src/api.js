// Talking to the course API. Lecture 7's helpers, now in a module of their own.
// Nothing here touches the page: that makes these easy to reuse and to test.

import { API, CUSTOMER } from './config.js';

export function apiUrl(path, params = {}) {
  const url = new URL(API + path);
  url.searchParams.set('customer', CUSTOMER);
  for (const [name, value] of Object.entries(params)) {
    if (value != null && value !== '') {
      url.searchParams.set(name, value);
    }
  }
  return url;
}

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const error = new Error(body.error ?? `HTTP ${res.status}`);
    error.status = res.status;
    error.retryAfter = Number(res.headers.get('Retry-After')) || 3;
    throw error;
  }
  return res.json();
}

export async function getWithRetry(url, { tries = 3, onWait = () => {} } = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await getJSON(url);
    } catch (error) {
      if (error.status !== 429 || attempt === tries) throw error;
      onWait(error.retryAfter);
      await wait(error.retryAfter * 1000);
    }
  }
}