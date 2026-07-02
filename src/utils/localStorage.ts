export function getLocalData<T>(key: string, fallback: T[] = []): T[] {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

export function setLocalData<T>(key: string, value: T[]): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export function addLocalItem<T extends { id: string | number }>(key: string, item: T): T[] {
  const existing = getLocalData<T>(key, []);
  const updated = [item, ...existing];
  setLocalData(key, updated);
  return updated;
}

export function removeLocalItem<T extends { id: string | number }>(key: string, itemId: string | number): T[] {
  const existing = getLocalData<T>(key, []);
  const updated = existing.filter((item) => item.id !== itemId);
  setLocalData(key, updated);
  return updated;
}

export const KEYS = {
  LISTINGS: 'campus_bookhub_listings',
  ORDERS: 'campus_bookhub_orders',
  WISHLIST: 'campus_bookhub_wishlist',
  REVIEWS: 'campus_bookhub_reviews',
};
