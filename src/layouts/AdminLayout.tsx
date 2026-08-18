import { useState, useCallback } from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router';
import {
  LayoutDashboard,
  Building2,
  FolderOpen,
  Users,
  Webhook,
  ScrollText,
  HeartPulse,
  RefreshCw,
  LogOut,
  Shield,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { authApi } from '@/lib/api';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { to: '/organizations', label: 'Organisations', icon: Building2 },
  { to: '/projects', label: 'Projets', icon: FolderOpen },
  { to: '/users', label: 'Utilisateurs', icon: Users },
  { to: '/webhooks', label: 'Webhooks', icon: Webhook },
  { to: '/audit', label: "Journal d'Audit", icon: ScrollText },
  { to: '/health', label: 'Santé', icon: HeartPulse },
] as const;

const ROUTE_TITLES: Record<string, string> = {
  '/dashboard': 'Tableau de bord',
  '/organizations': 'Organisations',
  '/projects': 'Projets',
  '/users': 'Utilisateurs',
  '/webhooks': 'Webhooks',
  '/audit': "Journal d'Audit",
  '/health': 'Santé & Infrastructure',
};

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  const handleLogout = useCallback(async () => {
    await authApi.signOut(); // clears the token + best-effort server-side revoke
    navigate('/login', { replace: true });
  }, [navigate]);

  const pageTitle = ROUTE_TITLES[location.pathname] ?? 'Admin';

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-orange-500 selection:text-white overflow-hidden">
      {/* ── Sidebar ─────────────────────────────────────────── */}
      <aside className="w-64 shrink-0 flex flex-col bg-slate-900 border-r border-slate-800">
        {/* Brand */}
        <div className="px-5 py-5 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-orange-600 text-white">
              <Shield size={16} />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white tracking-tight leading-none">
                CHANTIK
              </h1>
              <span className="inline-block mt-0.5 bg-orange-600/15 text-orange-400 text-[10px] font-semibold px-1.5 py-px rounded tracking-wider">
                SUPER ADMIN
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150',
                  isActive
                    ? 'bg-orange-600 text-white shadow-sm shadow-orange-600/20'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                )
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* User / Logout */}
        <div className="border-t border-slate-800 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300 shrink-0">
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-200 truncate">Admin</p>
              <p className="text-xs text-slate-500 truncate">super-admin</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="p-1.5 rounded-md text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors"
              title="Se déconnecter"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main Content ────────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="shrink-0 border-b border-slate-800 bg-slate-900/60 backdrop-blur px-6 py-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-100 tracking-tight">
            {pageTitle}
          </h2>
          <Button
            onClick={handleRefresh}
            variant="secondary"
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
          >
            <RefreshCw size={14} />
            Actualiser
          </Button>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto flex flex-col gap-6">
            <Outlet key={refreshKey} />
          </div>
        </main>
      </div>
    </div>
  );
}
