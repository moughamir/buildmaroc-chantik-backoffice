import { Server, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Metrics } from '@/lib/api';

interface SystemHealthProps {
  metrics: Metrics | null;
}

function InfoRow({ label, value, valueClass }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-slate-800/60 last:border-0">
      <span className="text-slate-400 text-xs">{label}</span>
      <span className={`font-semibold text-xs ${valueClass ?? 'text-white'}`}>{value}</span>
    </div>
  );
}

export function SystemHealth({ metrics }: SystemHealthProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20">
            <Server size={20} />
          </div>
          <div>
            <CardTitle className="text-sm text-white">État du Serveur Bun & Hono</CardTitle>
            <CardDescription className="text-xs text-slate-400">
              Runtime et connexions de base de données
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <InfoRow label="Statut du Runtime" value="En ligne (Bun)" valueClass="text-emerald-400" />
          <InfoRow
            label="Temps de Fonctionnement"
            value={`${Math.round(metrics?.uptime ?? 0)} secondes`}
          />
          <InfoRow
            label="Dernière Synchronisation DB"
            value={
              metrics?.timestamp ? new Date(metrics.timestamp).toLocaleTimeString() : '-'
            }
          />
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-lg border border-blue-500/20">
            <Globe size={20} />
          </div>
          <div>
            <CardTitle className="text-sm text-white">Isolation Multi-Tenant & RLS</CardTitle>
            <CardDescription className="text-xs text-slate-400">
              Paramètres de sécurité de l'architecture
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <InfoRow label="Modèle d'Isolation" value="Shared DB + organization_id" />
          <InfoRow
            label="Bypass Dev Auth"
            value="Gated (NODE_ENV !== production)"
            valueClass="text-orange-400"
          />
          <InfoRow label="Sécurité des Clés API" value="SHA-256 Hashed" valueClass="text-emerald-400" />
        </CardContent>
      </Card>
    </div>
  );
}
