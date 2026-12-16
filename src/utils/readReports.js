const STORAGE_KEY = 'ssh_read_report_ids';
const MAX_READ_IDS = 400;

let cachedIds = null;

function loadReadIds() {
  if (cachedIds) return cachedIds;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    cachedIds = new Set(Array.isArray(parsed) ? parsed.map(String) : []);
  } catch {
    cachedIds = new Set();
  }
  return cachedIds;
}

function saveReadIds(idSet) {
  try {
    // 최신 항목이 뒤에 남도록 FIFO 방식으로 최대 개수 제한
    const list = Array.from(idSet);
    const trimmed = list.length > MAX_READ_IDS ? list.slice(list.length - MAX_READ_IDS) : list;
    cachedIds = new Set(trimmed);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // localStorage 용량 초과 또는 비활성 환경에서는 메모리 캐시만 유지
  }
}

export function isReportRead(reportId) {
  if (reportId === null || reportId === undefined || reportId === '') return false;
  return loadReadIds().has(String(reportId));
}

export function markReportAsRead(reportId) {
  if (reportId === null || reportId === undefined || reportId === '') return false;
  const key = String(reportId);
  const ids = loadReadIds();
  if (ids.has(key)) return false;
  ids.add(key);
  saveReadIds(ids);
  return true;
}

export function resetReadReportsCacheForTest() {
  cachedIds = null;
}
