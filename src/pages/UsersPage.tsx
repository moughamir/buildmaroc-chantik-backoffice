import { useEffect, useState, useCallback } from 'react';
import { RefreshCw, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { loadAdminUsers, type AdminUser } from '@/lib/api';

const ROLE_LABELS: Record<string, string> = {
  'super-admin': 'Super Admin',
  admin: 'Admin',
  member: 'Membre',
  user: 'Utilisateur',
};

function roleBadgeClass(role: string | null): string {
  switch (role) {
    case 'super-admin':
      return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
    case 'admin':
      return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    case 'member':
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    default:
      return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}

export function UsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    const result = await loadAdminUsers();
    setUsers(result);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">
          Gestion des comptes utilisateurs et des rôles sur la plateforme.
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
          <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-lg border border-blue-500/20">
            <Users size={20} />
          </div>
          <div>
            <CardTitle className="text-white">Utilisateurs</CardTitle>
            <CardDescription className="text-slate-400">
              Gestion des comptes utilisateurs et des rôles.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <RefreshCw size={32} className="text-slate-600 animate-spin mb-3" />
              <p className="text-slate-400 text-sm">Chargement des utilisateurs...</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-slate-800">
              <Table>
                <TableHeader className="bg-slate-950/70">
                  <TableRow className="border-slate-800 hover:bg-transparent">
                    <TableHead className="text-slate-400 uppercase text-[10px]">Nom</TableHead>
                    <TableHead className="text-slate-400 uppercase text-[10px]">Email</TableHead>
                    <TableHead className="text-slate-400 uppercase text-[10px]">Rôle</TableHead>
                    <TableHead className="text-slate-400 uppercase text-[10px]">Créé le</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-slate-800/60">
                  {users.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8 text-slate-500">
                        Aucun utilisateur trouvé.
                      </TableCell>
                    </TableRow>
                  ) : (
                    users.map((user) => (
                      <TableRow key={user.id} className="border-slate-800/60 hover:bg-slate-800/30">
                        <TableCell className="font-medium text-white">{user.name ?? '—'}</TableCell>
                        <TableCell className="text-slate-300">{user.email}</TableCell>
                        <TableCell>
                          <Badge className={roleBadgeClass(user.role)}>
                            {user.role ? (ROLE_LABELS[user.role] ?? user.role) : '—'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-400">
                          {new Date(user.createdAt).toLocaleDateString()}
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