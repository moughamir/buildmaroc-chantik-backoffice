import { useEffect, useState, useCallback } from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { OrganizationsTable } from '@/components/tenants/OrganizationsTable';
import { loadAdminData, type Organization } from '@/lib/api';

export function OrganizationsPage() {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    const result = await loadAdminData();
    setOrganizations(result.organizations);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">
          Gestion et surveillance des organisations multi-tenants.
        </p>
        <Button
          onClick={loadData}
          disabled={loading}
          variant="secondary"
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Charger les données
        </Button>
      </div>
      <OrganizationsTable organizations={organizations} />
    </>
  );
}
