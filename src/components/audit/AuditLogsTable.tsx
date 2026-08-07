import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import type { AuditLog } from '@/lib/api';

interface AuditLogsTableProps {
  auditLogs: AuditLog[];
}

export function AuditLogsTable({ auditLogs }: AuditLogsTableProps) {
  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle className="text-white">Journal d'Audit Immutable</CardTitle>
        <CardDescription className="text-slate-400">
          Traçabilité complète des actions sensibles et des modifications de sécurité.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <Table>
            <TableHeader className="bg-slate-950/70">
              <TableRow className="border-slate-800 hover:bg-transparent">
                <TableHead className="text-slate-400 uppercase text-[10px]">Horodatage</TableHead>
                <TableHead className="text-slate-400 uppercase text-[10px]">Organisation</TableHead>
                <TableHead className="text-slate-400 uppercase text-[10px]">Action</TableHead>
                <TableHead className="text-slate-400 uppercase text-[10px]">Type d'Entité</TableHead>
                <TableHead className="text-slate-400 uppercase text-[10px]">ID Entité</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-slate-800/60">
              {auditLogs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                    Aucun événement d'audit enregistré.
                  </TableCell>
                </TableRow>
              ) : (
                auditLogs.map((log) => (
                  <TableRow key={log.id} className="border-slate-800/60 hover:bg-slate-800/30">
                    <TableCell className="text-slate-400">
                      {new Date(log.createdAt).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-medium text-white">
                      {log.orgName ?? 'Plateforme'}
                    </TableCell>
                    <TableCell>
                      <code className="text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded font-mono text-[11px]">
                        {log.action}
                      </code>
                    </TableCell>
                    <TableCell className="text-slate-300">{log.entityType}</TableCell>
                    <TableCell>
                      <code className="text-slate-500 font-mono text-[10px]">{log.entityId}</code>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
