const STORAGE_KEY = 'ssh_recent_searches';
const MAX_RECENT_SEARCHES = 8;

const CATEGORY_LABELS = {
  title: '제목',
  writer: '작성자',
  tag: '태그',
  sector: '산업',
  stock: '종목',
};

export function getRecentSearches() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && typeof item.query === 'string' && item.query.trim());
  } catch {
    return [];
  }
}

export function saveRecentSearch(query, category = 'title') {
  const normalizedQuery = typeof query === 'string' ? query.trim() : '';
  const normalizedCategory = category === 'tags' ? 'tag' : (category || 'title');
  if (!normalizedQuery || normalizedCategory === 'company') return getRecentSearches();

  const existing = getRecentSearches().filter(
    (item) => !(item.query === normalizedQuery && item.category === normalizedCategory)
  );
  const next = [{ query: normalizedQuery, category: normalizedCategory }, ...existing].slice(0, MAX_RECENT_SEARCHES);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage write 실패 시 무시
  }
  return next;
}

export function removeRecentSearch(query, category) {
  const next = getRecentSearches().filter(
    (item) => !(item.query === query && item.category === category)
  );
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage write 실패 시 무시
  }
  return next;
}

export function clearRecentSearches() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // storage remove 실패 시 무시
  }
  return [];
}

export function getSearchCategoryLabel(category) {
  const normalized = category === 'tags' ? 'tag' : category;
  return CATEGORY_LABELS[normalized] || '';
}
