import { useEffect, useState, useCallback } from 'react';
import { RefreshCw, Webhook } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { loadWebhooks, type Webhook as WebhookData } from '@/lib/api';

export function WebhooksPage() {
  const [webhooks, setWebhooks] = useState<WebhookData[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    const result = await loadWebhooks();
    setWebhooks(result);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">
          Surveillance des webhooks et intégrations externes configurés sur la plateforme.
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
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-lg border border-purple-500/20">
            <Webhook size={20} />
          </div>
          <div>
            <CardTitle className="text-white">Webhooks</CardTitle>
            <CardDescription className="text-slate-400">
              Configuration des notifications et intégrations externes.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <RefreshCw size={32} className="text-slate-600 animate-spin mb-3" />
              <p className="text-slate-400 text-sm">Chargement des webhooks...</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-slate-800">
              <Table>
                <TableHeader className="bg-slate-950/70">
                  <TableRow className="border-slate-800 hover:bg-transparent">
                    <TableHead className="text-slate-400 uppercase text-[10px]">Organisation</TableHead>
                    <TableHead className="text-slate-400 uppercase text-[10px]">Endpoint</TableHead>
                    <TableHead className="text-slate-400 uppercase text-[10px]">Événements</TableHead>
                    <TableHead className="text-slate-400 uppercase text-[10px]">Statut</TableHead>
                    <TableHead className="text-slate-400 uppercase text-[10px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-slate-800/60">
                  {webhooks.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                        Aucun webhook configuré.
                      </TableCell>
                    </TableRow>
                  ) : (
                    webhooks.map((webhook) => (
                      <TableRow key={webhook.id} className="border-slate-800/60 hover:bg-slate-800/30">
                        <TableCell className="font-medium text-white">
                          {webhook.orgName ?? 'Plateforme'}
                        </TableCell>
                        <TableCell>
                          <code className="text-slate-400 bg-slate-950 px-2 py-0.5 rounded font-mono text-[11px]">
                            {webhook.endpointUrl}
                          </code>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {webhook.events.map((event) => (
                              <code
                                key={event}
                                className="text-slate-300 bg-slate-800/60 px-1.5 py-0.5 rounded font-mono text-[10px]"
                              >
                                {event}
                              </code>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          {webhook.isActive ? (
                            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                              Actif
                            </Badge>
                          ) : (
                            <Badge className="bg-red-500/10 text-red-400 border-red-500/20">
                              Inactif
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="xs"
                            disabled
                            className="text-slate-500 hover:bg-transparent disabled:opacity-100"
                          >
                            Voir
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
