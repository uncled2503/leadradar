export const normalizeText = (text?: string): string => {
  if (!text) return "";
  let n = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  n = n.replace(/[^a-z0-9\s]/g, " ");
  n = n.replace(/\b(ltda|me|epp|s\/a|sa|inc|comercio|servicos)\b/g, "");
  return n.replace(/\s+/g, " ").trim();
};

export const normalizePhone = (phone?: string): string => {
  if (!phone) return "";
  return phone.replace(/\D/g, "");
};

export const normalizeWebsite = (url?: string): string => {
  if (!url) return "";
  let u = url.toLowerCase().trim();
  u = u.replace(/^https?:\/\//, "").replace(/^www\./, "");
  return u.split('/')[0];
};