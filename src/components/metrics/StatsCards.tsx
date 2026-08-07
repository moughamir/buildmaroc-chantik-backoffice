import { Building2, FolderKanban, CreditCard, ShieldAlert } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import type { Metrics } from '@/lib/api';

interface StatsCardsProps {
  metrics: Metrics | null;
}

export function StatsCards({ metrics }: StatsCardsProps) {
  const stats = [
    {
      label: 'Organisations Tenants',
      value: metrics?.totalOrganizations ?? '-',
      icon: Building2,
      iconClass: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    },
    {
      label: 'Chantiers Actifs',
      value: metrics?.totalProjects ?? '-',
      icon: FolderKanban,
      iconClass: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    },
    {
      label: "Abonnements Actifs",
      value: metrics?.totalSubscriptions ?? '-',
      icon: CreditCard,
      iconClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    },
    {
      label: "Événements d'Audit",
      value: metrics?.totalAuditEvents ?? '-',
      icon: ShieldAlert,
      iconClass: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="bg-slate-900 border-slate-800">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {stat.label}
              </p>
              <p className="text-3xl font-extrabold text-white mt-1">{stat.value}</p>
            </div>
            <div className={`p-3 rounded-lg border ${stat.iconClass}`}>
              <stat.icon size={24} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
