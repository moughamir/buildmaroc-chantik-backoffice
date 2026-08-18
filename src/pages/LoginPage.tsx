import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { Loader2, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { authApi, setToken } from '@/lib/api';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setError(null);
    setLoading(true);
    try {
      const res = await authApi.signIn(email, password);
      setToken(res.token);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Connexion impossible. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 font-sans antialiased selection:bg-orange-500 selection:text-white px-4">
      <Card className="w-full max-w-sm bg-slate-900 border-slate-800 ring-slate-800">
        <CardHeader className="items-center text-center gap-2 pt-8">
          <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-orange-600 text-white mb-1">
            <Shield size={22} />
          </div>
          <CardTitle className="text-lg font-bold text-white tracking-tight">
            Connexion à l'administration
          </CardTitle>
          <CardDescription className="text-slate-400">
            Accès réservé aux super administrateurs CHANTIK.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-6 pb-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium text-slate-300">
                Email
              </label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                required
                placeholder="admin@chantik.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-9 bg-slate-950/60 border-slate-700 text-slate-100 placeholder:text-slate-500 focus-visible:border-orange-500 focus-visible:ring-orange-500/30"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-medium text-slate-300">
                Mot de passe
              </label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-9 bg-slate-950/60 border-slate-700 text-slate-100 placeholder:text-slate-500 focus-visible:border-orange-500 focus-visible:ring-orange-500/30"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2"
              >
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="mt-1 h-9 bg-orange-600 hover:bg-orange-500 text-white shadow-sm shadow-orange-600/20 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Connexion en cours…
                </>
              ) : (
                'Se connecter'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}