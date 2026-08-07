import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import type { Organization } from '@/lib/api';

interface OrganizationsTableProps {
  organizations: Organization[];
}

export function OrganizationsTable({ organizations }: OrganizationsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return organizations.filter(
      (org) =>
        org.name.toLowerCase().includes(term) || org.slug.toLowerCase().includes(term)
    );
  }, [organizations, searchTerm]);

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <CardTitle className="text-white">Organisations & Multi-Tenancy</CardTitle>
          <CardDescription className="text-slate-400">
            Surveillance de l'isolation des données, de l'usage et des abonnements par tenant.
          </CardDescription>
        </div>
        <div className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-500" />
          <Input
            type="text"
            placeholder="Rechercher une organisation..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-500 focus-visible:ring-orange-500"
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <Table>
            <TableHeader className="bg-slate-950/70">
              <TableRow className="border-slate-800 hover:bg-transparent">
                <TableHead className="text-slate-400 uppercase text-[10px]">Organisation</TableHead>
                <TableHead className="text-slate-400 uppercase text-[10px]">Slug (Tenant ID)</TableHead>
                <TableHead className="text-slate-400 uppercase text-[10px]">Plan</TableHead>
                <TableHead className="text-slate-400 uppercase text-[10px]">Projets</TableHead>
                <TableHead className="text-slate-400 uppercase text-[10px]">Membres</TableHead>
                <TableHead className="text-slate-400 uppercase text-[10px]">Création</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-slate-800/60">
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                    Aucune organisation trouvée.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((org) => (
                  <TableRow key={org.id} className="border-slate-800/60 hover:bg-slate-800/30">
                    <TableCell className="font-medium text-white">{org.name}</TableCell>
                    <TableCell>
                      <code className="bg-slate-950 px-2 py-0.5 rounded text-slate-400 font-mono text-[11px]">
                        {org.slug}
                      </code>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={org.subscription?.plan === 'enterprise' ? 'destructive' : 'secondary'}
                        className={
                          org.subscription?.plan === 'enterprise'
                            ? 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                            : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        }
                      >
                        {org.subscription?.plan ?? 'starter'}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-semibold text-slate-200">{org.projectCount}</TableCell>
                    <TableCell className="text-slate-300">{org.memberCount}</TableCell>
                    <TableCell className="text-slate-400">
                      {new Date(org.createdAt).toLocaleDateString()}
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
