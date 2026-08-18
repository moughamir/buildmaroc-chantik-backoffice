import { useEffect, useState, useCallback } from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SystemHealth } from '@/components/system/SystemHealth';
import { loadAdminData, type Metrics } from '@/lib/api';

export function HealthPage() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    const result = await loadAdminData();
    setMetrics(result.metrics);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">
          État de santé du serveur et de l'infrastructure multi-tenant.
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
      <SystemHealth metrics={metrics} />
    </>
  );
}
