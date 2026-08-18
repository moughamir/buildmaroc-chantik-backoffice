import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FolderOpen } from 'lucide-react';

export function ProjectsPage() {
  return (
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
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <FolderOpen size={48} className="text-slate-700 mb-4" />
          <p className="text-slate-400 text-sm font-medium">Module en cours de développement</p>
          <p className="text-slate-600 text-xs mt-1">
            La gestion des projets sera disponible prochainement.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
