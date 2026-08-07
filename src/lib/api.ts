/**
 * CHANTIK Super Admin — API client (modular fetch wrapper).
 */

const ADMIN_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json',
  'x-user-id': 'super-admin',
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

async function fetchJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(path, { headers: ADMIN_HEADERS });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch (err) {
    console.error(`Failed to fetch ${path}:`, err);
    return null;
  }
}

export async function loadAdminData(): Promise<AdminData> {
  const [metrics, organizations, auditLogs] = await Promise.all([
    fetchJson<Metrics>('/api/v1/admin/metrics'),
    fetchJson<Organization[]>('/api/v1/admin/organizations'),
    fetchJson<AuditLog[]>('/api/v1/admin/audit-logs'),
  ]);

  return {
    metrics,
    organizations: organizations ?? [],
    auditLogs: auditLogs ?? [],
  };
}
