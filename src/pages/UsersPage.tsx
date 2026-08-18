import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users } from 'lucide-react';

export function UsersPage() {
  return (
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
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Users size={48} className="text-slate-700 mb-4" />
          <p className="text-slate-400 text-sm font-medium">Module en cours de développement</p>
          <p className="text-slate-600 text-xs mt-1">
            La gestion des utilisateurs sera disponible prochainement.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
