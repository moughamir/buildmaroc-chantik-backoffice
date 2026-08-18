import { useEffect, useState, useCallback } from 'react';
import { RefreshCw, FolderOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { loadAdminProjects, type AdminProject } from '@/lib/api';

const STATUS_LABELS: Record<string, string> = {
  planning: 'Planification',
  in_progress: 'En cours',
  completed: 'Terminé',
  archived: 'Archivé',
};

function statusBadgeClass(status: string | null): string {
  switch (status) {
    case 'planning':
      return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    case 'in_progress':
      return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
    case 'completed':
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case 'archived':
      return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    default:
      return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}

export function ProjectsPage() {
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    const result = await loadAdminProjects();
    setProjects(result);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">
          Vue d'ensemble des chantiers et projets actifs sur la plateforme.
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
          <div className="p-2.5 bg-orange-500/10 text-orange-400 rounded-lg border border-orange-500/20">
            <FolderOpen size={20} />
          </div>
          <div>
            <CardTitle className="text-white">Projets</CardTitle>
            <CardDescription className="text-slate-400">
              Gestion des chantiers et projets actifs.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <RefreshCw size={32} className="text-slate-600 animate-spin mb-3" />
              <p className="text-slate-400 text-sm">Chargement des projets...</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-slate-800">
              <Table>
                <TableHeader className="bg-slate-950/70">
                  <TableRow className="border-slate-800 hover:bg-transparent">
                    <TableHead className="text-slate-400 uppercase text-[10px]">Nom</TableHead>
                    <TableHead className="text-slate-400 uppercase text-[10px]">Organisation</TableHead>
                    <TableHead className="text-slate-400 uppercase text-[10px]">Type</TableHead>
                    <TableHead className="text-slate-400 uppercase text-[10px]">Statut</TableHead>
                    <TableHead className="text-slate-400 uppercase text-[10px]">Adresse</TableHead>
                    <TableHead className="text-slate-400 uppercase text-[10px]">Créé le</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-slate-800/60">
                  {projects.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                        Aucun projet trouvé.
                      </TableCell>
                    </TableRow>
                  ) : (
                    projects.map((project) => (
                      <TableRow key={project.id} className="border-slate-800/60 hover:bg-slate-800/30">
                        <TableCell className="font-medium text-white">{project.name}</TableCell>
                        <TableCell className="text-slate-300">{project.orgName ?? '—'}</TableCell>
                        <TableCell className="text-slate-400">{project.projectType ?? '—'}</TableCell>
                        <TableCell>
                          <Badge className={statusBadgeClass(project.status)}>
                            {project.status ? (STATUS_LABELS[project.status] ?? project.status) : '—'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-400">{project.address ?? '—'}</TableCell>
                        <TableCell className="text-slate-400">
                          {new Date(project.createdAt).toLocaleDateString()}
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