/**
 * CHANTIK Super Admin — API client (typed Hono RPC client).
 *
 * The client is built with `hc` from 'hono/client' (the Hono RPC typed
 * client), typed against an `AdminAppType` that mirrors the admin surface of
 * the backend app. The hc base path is `''` so every route resolves to the
 * exact path the backend serves (`/api/v1/admin/*`), preserving the previous
 * same-origin relative fetch behavior. The `x-user-id` dev-bypass header is
 * sent only when VITE_AUTH_DEV_BYPASS === '1' (the backend additionally
 * requires AUTH_DEV_BYPASS=1 in a non-production environment, with no
 * Authorization header).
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

const ADMIN_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json',
  ...(import.meta.env.VITE_AUTH_DEV_BYPASS === '1' ? { 'x-user-id': 'super-admin' } : {}),
};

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
};

type AdminAppType = Hono<{}, AdminApiSchema, '/'>;

const client = hc<AdminAppType>('', { headers: ADMIN_HEADERS });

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
