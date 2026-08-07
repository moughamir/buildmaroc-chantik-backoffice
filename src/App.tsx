import { useEffect, useState, useCallback } from 'react';
import { RefreshCw, CheckCircle2, Building2, Lock, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { StatsCards } from '@/components/metrics/StatsCards';
import { OrganizationsTable } from '@/components/tenants/OrganizationsTable';
import { AuditLogsTable } from '@/components/audit/AuditLogsTable';
import { SystemHealth } from '@/components/system/SystemHealth';
import { loadAdminData, type AdminData } from '@/lib/api';

const EMPTY_DATA: AdminData = {
  metrics: null,
  organizations: [],
  auditLogs: [],
};

export default function App() {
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
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-orange-500 selection:text-white">
      {/* Top Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-orange-600 text-white font-black text-xs px-2.5 py-1 rounded shadow-sm tracking-wider">
            SUPER ADMIN
          </div>
          <h1 className="text-lg font-bold text-slate-100 tracking-tight">
            CHANTIK SaaS Control Center
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold">
            <CheckCircle2 size={14} />
            <span>Platform Healthy</span>
          </div>
          <Button
            onClick={loadData}
            disabled={loading}
            variant="secondary"
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            Actualiser
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6 flex flex-col gap-6">
        <StatsCards metrics={data.metrics} />

        <Tabs defaultValue="tenants" className="w-full">
          <TabsList className="bg-slate-900 border border-slate-800">
            <TabsTrigger
              value="tenants"
              className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
            >
              <Building2 size={16} />
              Tenants ({data.organizations.length})
            </TabsTrigger>
            <TabsTrigger
              value="audits"
              className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
            >
              <Lock size={16} />
              Journal d'Audit ({data.auditLogs.length})
            </TabsTrigger>
            <TabsTrigger
              value="system"
              className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
            >
              <Activity size={16} />
              Santé & Infrastructure
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tenants" className="mt-4">
            <OrganizationsTable organizations={data.organizations} />
          </TabsContent>

          <TabsContent value="audits" className="mt-4">
            <AuditLogsTable auditLogs={data.auditLogs} />
          </TabsContent>

          <TabsContent value="system" className="mt-4">
            <SystemHealth metrics={data.metrics} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
