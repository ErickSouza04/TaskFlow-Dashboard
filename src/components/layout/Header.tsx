import { useLocation } from 'react-router-dom';
import { Menu, Moon, Search, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/store/theme.store';
import { Avatar } from '@/components/ui/Avatar';
import { useAuthStore } from '@/store/auth.store';

const TITLES: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': {
    title: 'Dashboard',
    subtitle: 'Visão geral da sua produtividade',
  },
  '/tasks': { title: 'Tarefas', subtitle: 'Gerencie e acompanhe seu trabalho' },
  '/profile': { title: 'Perfil', subtitle: 'Suas informações pessoais' },
  '/settings': {
    title: 'Configurações',
    subtitle: 'Preferências e aparência',
  },
};

interface HeaderProps {
  onOpenMobile: () => void;
}

export function Header({ onOpenMobile }: HeaderProps) {
  const { pathname } = useLocation();
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const user = useAuthStore((s) => s.user);

  const meta = TITLES[pathname] ?? {
    title: 'TaskFlow',
    subtitle: 'Bem-vindo de volta',
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button
          onClick={onOpenMobile}
          className="rounded-lg p-2 text-muted transition-colors hover:bg-surface-2 hover:text-foreground lg:hidden"
          aria-label="Abrir menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-semibold text-foreground sm:text-xl">
            {meta.title}
          </h1>
          <p className="hidden truncate text-xs text-muted sm:block">
            {meta.subtitle}
          </p>
        </div>

        <div className="hidden items-center md:flex">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              placeholder="Buscar..."
              className="h-10 w-56 rounded-xl border border-border bg-surface-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted/70 transition-all focus:border-brand-500/50 focus:bg-surface focus:ring-4 focus:ring-brand-500/10"
              onFocus={(e) => e.currentTarget.blur()}
              readOnly
              aria-label="Buscar (use a página de tarefas)"
            />
          </div>
        </div>

        <button
          onClick={toggleTheme}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-2 text-muted transition-colors hover:text-foreground"
          aria-label="Alternar tema"
        >
          <motion.span
            key={theme}
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" />
            ) : (
              <Moon className="h-[18px] w-[18px]" />
            )}
          </motion.span>
        </button>

        <Avatar name={user?.name ?? 'Usuário'} size="md" />
      </div>
    </header>
  );
}
