/**
 * CHANTIK Super Admin — API client (typed Hono RPC client).
 *
 * The client is built with `hc` from 'hono/client' (the Hono RPC typed
 * client), typed against an `AdminAppType` that mirrors the admin surface of
 * the backend app. The hc base path is `''` so every route resolves to the
 * exact path the backend serves (`/api/v1/admin/*`), preserving the previous
 * same-origin relative fetch behavior.
 *
 * Auth: the session token (stored in localStorage under `chantik_auth_token`,
 * same key as the main frontend) is sent as `Authorization: Bearer <token>` on
 * every request. The token is read from localStorage on each request — never
 * cached at module level — so sign-in/sign-out take effect immediately. The
 * `x-user-id` dev-bypass header is sent only when VITE_AUTH_DEV_BYPASS === '1'
 * AND no token is present (the backend additionally requires AUTH_DEV_BYPASS=1
 * in a non-production environment, with no Authorization header).
 *
 * WHY NOT `hc<AppType>` with the backend's exported type: the backend's
 * `export type AppType = typeof app` (`backend/src/index.ts:78`) carries NO
 * route types — hono's type accumulation only works with the chained pattern
 * (`new Hono().get(...)`), while the backend registers routes via unassigned
 * `app.route(...)` calls, so `typeof app` resolves to an empty schema and
 * `hc<AppType>` produces an untyped client (verified against hono 4.13.x).
 * Fixing that would require editing backend source (out of scope). The schema
 * below is a hand-maintained type mirror of `backend/src/routes/admin.ts`
 * (mounted at `/api/v1/admin`); keep it in sync when the backend admin API
 * changes.
 */
import { hc } from 'hono/client';
import type { Hono } from 'hono';
import type { ClientResponse } from 'hono/client';

// ============================================================================
// Token helpers (localStorage-backed, shared key with the main frontend)
// ============================================================================

export const TOKEN_KEY = 'chantik_auth_token';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

// ============================================================================
// Auth types (better-auth email/password + bearer plugin)
// ============================================================================

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

/**
 * Per-request headers. Reads the token from localStorage on every call so the
 * client always reflects the current auth state.
 */
function buildHeaders(): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  } else if (import.meta.env.VITE_AUTH_DEV_BYPASS === '1') {
    headers['x-user-id'] = 'super-admin';
  }
  return headers;
}

export interface Metrics {
  totalOrganizations: number;
  totalProjects: number;
  totalSubscriptions: number;
  totalAuditEvents: number;
  status: string;
  uptime: number;
  timestamp: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  billingEmail: string;
  createdAt: string;
  subscription: {
    plan: string;
    status: string;
    maxProjects: number;
  };
  projectCount: number;
  memberCount: number;
}

export interface AuditLog {
  id: string;
  organizationId: string;
  orgName: string | null;
  userId: string | null;
  action: string;
  entityType: string;
  entityId: string;
  createdAt: string;
}

export interface Webhook {
  id: string;
  organizationId: string;
  orgName: string | null;
  endpointUrl: string;
  isActive: boolean;
  events: string[];
}

export interface AdminProject {
  id: string;
  name: string;
  status: string | null;
  address: string | null;
  region: string | null;
  organizationId: string | null;
  orgName: string | null;
  projectType: string | null;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  role: string | null;
  createdAt: string;
}

export interface AdminData {
  metrics: Metrics | null;
  organizations: Organization[];
  auditLogs: AuditLog[];
}

/** Type mirror of the admin endpoints of the backend app (see header note). */
type AdminApiSchema = {
  '/api/v1/admin/metrics': {
    $get: { input: {}; output: Metrics; outputFormat: 'json'; status: 200 };
  };
  '/api/v1/admin/organizations': {
    $get: { input: {}; output: Organization[]; outputFormat: 'json'; status: 200 };
  };
  '/api/v1/admin/audit-logs': {
    $get: { input: {}; output: AuditLog[]; outputFormat: 'json'; status: 200 };
  };
  '/api/v1/admin/webhooks': {
    $get: { input: {}; output: Webhook[]; outputFormat: 'json'; status: 200 };
  };
  '/api/v1/admin/projects': {
    $get: { input: {}; output: AdminProject[]; outputFormat: 'json'; status: 200 };
  };
  '/api/v1/admin/users': {
    $get: { input: {}; output: AdminUser[]; outputFormat: 'json'; status: 200 };
  };
};

type AdminAppType = Hono<{}, AdminApiSchema, '/'>;

/** Fresh client per call so headers reflect the current token. */
function getClient() {
  return hc<AdminAppType>('', { headers: buildHeaders() });
}

async function fetchJson<T>(path: string, call: () => Promise<ClientResponse<unknown>>): Promise<T | null> {
  try {
    const res = await call();
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch (err) {
    console.error(`Failed to fetch ${path}:`, err);
    return null;
  }
}

export async function loadAdminData(): Promise<AdminData> {
  const client = getClient();
  const [metrics, organizations, auditLogs] = await Promise.all([
    fetchJson<Metrics>('/api/v1/admin/metrics', () => client.api.v1.admin.metrics.$get()),
    fetchJson<Organization[]>('/api/v1/admin/organizations', () => client.api.v1.admin.organizations.$get()),
    fetchJson<AuditLog[]>('/api/v1/admin/audit-logs', () => client.api.v1.admin['audit-logs'].$get()),
  ]);

  return {
    metrics,
    organizations: organizations ?? [],
    auditLogs: auditLogs ?? [],
  };
}

export async function loadWebhooks(): Promise<Webhook[]> {
  const client = getClient();
  const result = await fetchJson<Webhook[]>('/api/v1/admin/webhooks', () => client.api.v1.admin.webhooks.$get());
  return result ?? [];
}

export async function loadAdminProjects(): Promise<AdminProject[]> {
  const client = getClient();
  const result = await fetchJson<AdminProject[]>('/api/v1/admin/projects', () => client.api.v1.admin.projects.$get());
  return result ?? [];
}

export async function loadAdminUsers(): Promise<AdminUser[]> {
  const client = getClient();
  const result = await fetchJson<AdminUser[]>('/api/v1/admin/users', () => client.api.v1.admin.users.$get());
  return result ?? [];
}

// ============================================================================
// Auth API (better-auth endpoints live under /api/auth, NOT /api/v1)
// ============================================================================

async function rawRequest<T>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...buildHeaders(),
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    let message = `HTTP ${response.status}: ${response.statusText}`;
    try {
      const body = await response.json();
      if (body?.error) message = body.error;
      else if (body?.message) message = body.message;
    } catch {
      // Ignore JSON parse errors.
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export const authApi = {
  /** POST /api/auth/sign-in/email → { token, user } */
  signIn: (email: string, password: string) =>
    rawRequest<AuthResponse>('/api/auth/sign-in/email', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  /** Clears the local token, then best-effort revokes the session server-side. */
  signOut: async (): Promise<void> => {
    clearToken();
    try {
      await rawRequest<{ success: boolean }>('/api/auth/sign-out', { method: 'POST' });
    } catch {
      // Local token is already cleared — server-side revocation is best-effort.
    }
  },

  /** GET /api/auth/get-session — validates the stored Bearer token. */
  getSession: () =>
    rawRequest<{ session: unknown; user: AuthUser } | null>('/api/auth/get-session', {
      method: 'GET',
    }),
};