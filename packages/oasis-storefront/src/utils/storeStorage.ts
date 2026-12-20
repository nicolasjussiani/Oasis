import {
  CATEGORIES,
  PRODUCTS,
  type Product,
  STORE_INFO,
} from "../data/catalog";

export interface StoreSettings {
  name: string;
  tagline: string;
  logoUrl: string;
  primaryColor: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  adminPassword: string;
}

const PRODUCTS_KEY = "oasis_admin_products_v1";
const SETTINGS_KEY = "oasis_admin_settings_v1";
const SESSION_KEY = "oasis_admin_session_v1";

export const DEFAULT_SETTINGS: StoreSettings = {
  name: STORE_INFO.name,
  tagline: STORE_INFO.tagline,
  logoUrl: STORE_INFO.logoUrl,
  primaryColor: STORE_INFO.primaryColor,
  whatsappNumber: STORE_INFO.whatsappNumber,
  whatsappDisplay: STORE_INFO.whatsappDisplay,
  adminPassword: "oasis123",
};

export function loadProducts(): Product[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (!raw) return PRODUCTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : PRODUCTS;
  } catch {
    return PRODUCTS;
  }
}

export function saveProducts(products: Product[]): void {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

export function resetProducts(): Product[] {
  localStorage.removeItem(PRODUCTS_KEY);
  return PRODUCTS;
}

export function loadSettings(): StoreSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: StoreSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function isAdminAuthenticated(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function setAdminAuthenticated(value: boolean): void {
  try {
    if (value) sessionStorage.setItem(SESSION_KEY, "1");
    else sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore storage errors
  }
}

export function getCategoryLabel(categoryId: string): string {
  return CATEGORIES.find((c) => c.id === categoryId)?.label ?? categoryId;
}
