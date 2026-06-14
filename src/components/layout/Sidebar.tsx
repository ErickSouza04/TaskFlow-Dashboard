import { NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  ListChecks,
  LogOut,
  Settings,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { Logo } from './Logo';
import { Avatar } from '@/components/ui/Avatar';
import { useAuthStore } from '@/store/auth.store';
import { cn } from '@/utils/cn';
import { toast } from '@/store/toast.store';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tasks', label: 'Tarefas', icon: ListChecks },
  { to: '/profile', label: 'Perfil', icon: User },
  { to: '/settings', label: 'Configurações', icon: Settings },
];

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.info('Sessão encerrada', 'Você saiu da sua conta com segurança.');
    navigate('/login');
  };

  return (
    <div className="flex h-full flex-col bg-[#0b0b12] text-slate-300">
      {/* subtle ambient gradient */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-brand-600/15 to-transparent" />

      <div className="relative flex h-16 items-center px-5">
        <Logo />
      </div>

      <div className="relative mx-3 mb-2 mt-2 rounded-xl border border-white/5 bg-white/[0.03] p-3">
        <div className="flex items-center gap-2 text-xs font-medium text-brand-300">
          <Sparkles className="h-3.5 w-3.5" />
          Plano Pro
        </div>
        <p className="mt-1 text-xs text-slate-400">
          Acesso total a analytics e produtividade.
        </p>
      </div>

      <nav className="relative flex-1 space-y-1 px-3 py-3">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'text-white'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white',
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active"
                    className="absolute inset-0 -z-10 rounded-xl border border-brand-500/30 bg-brand-500/15 shadow-glow-sm"
                    transition={{ type: 'spring', duration: 0.5, bounce: 0.2 }}
                  />
                )}
                <item.icon
                  className={cn(
                    'h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110',
                    isActive && 'text-brand-300',
                  )}
                />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="relative border-t border-white/5 p-3">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <Avatar name={user?.name ?? 'Usuário'} size="md" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">
              {user?.name}
            </p>
            <p className="truncate text-xs text-slate-400">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-rose-400"
            aria-label="Sair"
            title="Sair"
          >
            <LogOut className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  return (
    <>
      {/* Desktop */}
      <aside className="relative hidden w-64 shrink-0 overflow-hidden border-r border-border lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={onCloseMobile}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', duration: 0.4, bounce: 0.1 }}
              className="relative h-full w-72 overflow-hidden shadow-2xl"
            >
              <button
                onClick={onCloseMobile}
                className="absolute right-3 top-4 z-10 rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white"
                aria-label="Fechar menu"
              >
                <X className="h-5 w-5" />
              </button>
              <SidebarContent onNavigate={onCloseMobile} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
