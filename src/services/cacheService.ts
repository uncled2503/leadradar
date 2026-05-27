import { normalizeText } from "../utils/normalizeLead";

const CACHE_PREFIX = "lr_scrape_cache_";
const CACHE_EXPIRY_MS = 24 * 60 * 60 * 1000;

export const getScrapeCache = (niche: string, city: string) => {
  const key = `${CACHE_PREFIX}${normalizeText(niche)}_${normalizeText(city)}`;
  const cached = localStorage.getItem(key);
  if (!cached) return null;

  try {
    const parsed = JSON.parse(cached);
    if (Date.now() - parsed.timestamp > CACHE_EXPIRY_MS) {
      localStorage.removeItem(key);
      return null;
    }
    return parsed.data;
  } catch (e) {
    return null;
  }
};

export const setScrapeCache = (niche: string, city: string, data: any) => {
  const key = `${CACHE_PREFIX}${normalizeText(niche)}_${normalizeText(city)}`;
  localStorage.setItem(key, JSON.stringify({
    timestamp: Date.now(),
    data
  }));
};