import { useEffect, useState, useCallback } from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatsCards } from '@/components/metrics/StatsCards';
import { loadAdminData, type AdminData } from '@/lib/api';

const EMPTY_DATA: AdminData = {
  metrics: null,
  organizations: [],
  auditLogs: [],
};

export function DashboardPage() {
  const [data, setData] = useState<AdminData>(EMPTY_DATA);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    const result = await loadAdminData();
    setData(result);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">
          Vue d'ensemble de la plateforme CHANTIK.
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
      <StatsCards metrics={data.metrics} />
    </>
  );
}
