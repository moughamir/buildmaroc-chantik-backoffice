import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router';
import { Loader2, Shield } from 'lucide-react';
import { authApi, clearToken, getToken } from '@/lib/api';

const DEV_BYPASS = import.meta.env.VITE_AUTH_DEV_BYPASS === '1';

/**
 * Route guard for the admin console.
 *
 * - No token: in production → redirect to /login. In dev (VITE_AUTH_DEV_BYPASS
 *   === '1') the API falls back to the `x-user-id` header, so access is allowed
 *   to keep the local workflow working.
 * - Token present: validated on mount via GET /api/auth/get-session. An
 *   invalid/expired token is cleared; production redirects to /login, dev falls
 *   back to the bypass.
 */
export function RequireAuth() {
  const [checking, setChecking] = useState(true);
  const [valid, setValid] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function check() {
      const token = getToken();

      if (!token) {
        if (!cancelled) {
          setValid(DEV_BYPASS);
          setChecking(false);
        }
        return;
      }

      try {
        const session = await authApi.getSession();
        if (cancelled) return;
        if (session?.user) {
          setValid(true);
        } else {
          clearToken();
          setValid(DEV_BYPASS);
        }
      } catch {
        if (cancelled) return;
        clearToken();
        setValid(DEV_BYPASS);
      } finally {
        if (!cancelled) setChecking(false);
      }
    }

    check();
    return () => {
      cancelled = true;
    };
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-950 text-slate-100 font-sans antialiased">
        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-orange-600 text-white">
          <Shield size={22} />
        </div>
        <Loader2 size={20} className="animate-spin text-orange-500" />
        <p className="text-sm text-slate-400">Vérification de la session…</p>
      </div>
    );
  }

  if (!valid) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}