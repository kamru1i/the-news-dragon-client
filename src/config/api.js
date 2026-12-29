export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://the-news-dragon-server-kamru1i.vercel.app"
).replace(/\/+$/, "");

async function parseJsonResponse(res, allowEmpty = false) {
  const text = await res.text();
  if (!text) {
    return allowEmpty ? null : [];
  }
  return JSON.parse(text);
}

function buildQueryString(params = {}) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "" || value === false) {
      return;
    }
    searchParams.set(key, String(value));
  });
  const qs = searchParams.toString();
  return qs ? `?${qs}` : "";
}

export async function fetchCategories() {
  const res = await fetch(`${API_BASE_URL}/categories`);
  if (!res.ok) {
    throw new Error(`Failed to load categories (status ${res.status})`);
  }
  return parseJsonResponse(res);
}

export async function fetchTrendingNews(limit = 6) {
  const qs = buildQueryString({ limit });
  const res = await fetch(`${API_BASE_URL}/news/trending${qs}`);
  if (!res.ok) {
    throw new Error(`Failed to load trending news (status ${res.status})`);
  }
  return parseJsonResponse(res);
}

export async function fetchCategoryNews(id, params = {}) {
  const safeId = encodeURIComponent(String(id ?? "0"));
  const qs = buildQueryString(params);
  const res = await fetch(`${API_BASE_URL}/categories/${safeId}${qs}`);
  if (!res.ok) {
    throw new Error(`Failed to load category news (status ${res.status})`);
  }
  return parseJsonResponse(res);
}

export async function fetchNewsById(id) {
  const safeId = encodeURIComponent(String(id ?? ""));
  const res = await fetch(`${API_BASE_URL}/news/${safeId}`);
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`Failed to load news article (status ${res.status})`);
  }
  return parseJsonResponse(res, true);
}
