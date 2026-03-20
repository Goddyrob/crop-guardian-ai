export interface ScanRecord {
  id: string;
  created_at: string;
  crop: string | null;
  is_healthy: boolean;
  disease_name: string | null;
  confidence: string | null;
  severity: string | null;
  description: string | null;
  treatment: string[] | null;
  prevention: string[] | null;
}

const STORAGE_KEY = "crop-guardian-scan-history";
const MAX_HISTORY_ITEMS = 20;

const safeParse = (value: string | null) => {
  if (!value) return [] as ScanRecord[];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as ScanRecord[]) : [];
  } catch {
    return [] as ScanRecord[];
  }
};

export const getLocalScanHistory = (): ScanRecord[] => {
  if (typeof window === "undefined") return [];
  return safeParse(window.localStorage.getItem(STORAGE_KEY));
};

export const setLocalScanHistory = (records: ScanRecord[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records.slice(0, MAX_HISTORY_ITEMS)));
};

export const appendLocalScanHistory = (record: ScanRecord) => {
  const existing = getLocalScanHistory();
  setLocalScanHistory([record, ...existing]);
};

export const clearLocalScanHistory = () => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
};

export const createLocalScanRecord = (data: Omit<ScanRecord, "id" | "created_at">): ScanRecord => {
  const id = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return {
    id,
    created_at: new Date().toISOString(),
    ...data,
  };
};
