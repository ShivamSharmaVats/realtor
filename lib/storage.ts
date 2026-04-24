import {
  seedActivity,
  seedHomeConfig,
  seedListings,
  seedSession,
  seedUsers,
  STORAGE_KEYS,
} from "@/lib/data";
import type { HomeConfig, Listing, SessionState, UserAccount, UserActivity } from "@/lib/types";

function hasWindow(): boolean {
  return typeof window !== "undefined";
}

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) {
    return fallback;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function readSeeded<T>(key: string, fallback: T): T {
  if (!hasWindow()) {
    return fallback;
  }

  const existing = window.localStorage.getItem(key);
  if (existing === null) {
    window.localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }

  const parsed = safeParse(existing, fallback);
  if (parsed === fallback) {
    window.localStorage.setItem(key, JSON.stringify(fallback));
  }
  return parsed;
}

function writeSeeded<T>(key: string, value: T): void {
  if (!hasWindow()) {
    return;
  }
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getListings(): Listing[] {
  return readSeeded(STORAGE_KEYS.listings, seedListings);
}

export function saveListings(listings: Listing[]): void {
  writeSeeded(STORAGE_KEYS.listings, listings);
}

export function getHomeConfig(): HomeConfig {
  return readSeeded(STORAGE_KEYS.homeConfig, seedHomeConfig);
}

export function saveHomeConfig(config: HomeConfig): void {
  writeSeeded(STORAGE_KEYS.homeConfig, config);
}

export function getUsers(): UserAccount[] {
  return readSeeded(STORAGE_KEYS.users, seedUsers);
}

export function saveUsers(users: UserAccount[]): void {
  writeSeeded(STORAGE_KEYS.users, users);
}

export function getActivity(): UserActivity[] {
  return readSeeded(STORAGE_KEYS.activity, seedActivity);
}

export function saveActivity(activity: UserActivity[]): void {
  writeSeeded(STORAGE_KEYS.activity, activity);
}

export function getSession(): SessionState {
  return readSeeded(STORAGE_KEYS.session, seedSession);
}

export function saveSession(session: SessionState): void {
  writeSeeded(STORAGE_KEYS.session, session);
}

export function appendActivity(message: string, userId?: string): void {
  const next: UserActivity = {
    id: createId("activity"),
    message,
    createdAt: new Date().toISOString(),
    userId,
  };
  const existing = getActivity();
  saveActivity([next, ...existing].slice(0, 50));
}

export function createId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
