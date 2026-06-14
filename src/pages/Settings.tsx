import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogOut, Monitor, Moon, Sun, Target } from 'lucide-react';
import { useThemeStore } from '@/store/theme.store';
import { useAuthStore } from '@/store/auth.store';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Switch } from '@/components/ui/Switch';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { toast } from '@/store/toast.store';
import { useSettingsStore } from '@/store/settings.store';
import { cn } from '@/utils/cn';
import type { Theme } from '@/types';

const THEME_OPTIONS: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Claro', icon: Sun },
  { value: 'dark', label: 'Escuro', icon: Moon },
];

export function Settings() {
  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const weeklyGoal = useSettingsStore((s) => s.weeklyGoal);
  const setWeeklyGoalStore = useSettingsStore((s) => s.setWeeklyGoal);
  const notifications = useSettingsStore((s) => s.notifications);
  const setNotifications = useSettingsStore((s) => s.setNotifications);

  const [draftGoal, setDraftGoal] = useState(weeklyGoal);
  const [confirmLogout, setConfirmLogout] = useState(false);

  const saveGoal = (value: number) => {
    const clamped = Math.max(1, Math.min(100, value));
    setWeeklyGoalStore(clamped);
    toast.success('Meta atualizada', `Sua meta semanal agora é ${clamped}.`);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Appearance */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardHeader>
            <CardTitle>Aparência</CardTitle>
            <CardDescription>
              Personalize a aparência do seu dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Monitor className="h-4 w-4 text-muted" />
              Tema
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {THEME_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setTheme(opt.value)}
                  className={cn(
                    'flex items-center gap-3 rounded-xl border p-4 text-left transition-all',
                    theme === opt.value
                      ? 'border-brand-500/50 bg-brand-500/5 ring-2 ring-brand-500/20'
                      : 'border-border hover:border-brand-500/30 hover:bg-surface-2',
                  )}
                >
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-lg',
                      theme === opt.value
                        ? 'bg-brand-gradient text-white'
                        : 'bg-surface-2 text-muted',
                    )}
                  >
                    <opt.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {opt.label}
                    </p>
                    <p className="text-xs text-muted">Tema {opt.label.toLowerCase()}</p>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Productivity */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Produtividade</CardTitle>
            <CardDescription>
              Defina sua meta semanal de tarefas concluídas.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Target className="h-4 w-4 text-muted" />
                  Meta semanal
                </span>
                <span className="rounded-lg bg-brand-500/10 px-2.5 py-1 text-sm font-semibold text-brand-500">
                  {draftGoal} tarefas
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={50}
                value={draftGoal}
                onChange={(e) => setDraftGoal(Number(e.target.value))}
                onMouseUp={(e) => saveGoal(Number(e.currentTarget.value))}
                onTouchEnd={(e) => saveGoal(Number(e.currentTarget.value))}
                className="w-full accent-brand-500"
              />
              <div className="mt-1 flex justify-between text-xs text-muted">
                <span>1</span>
                <span>50</span>
              </div>
            </div>

            <div className="border-t border-border pt-5">
              <Switch
                checked={notifications}
                onChange={setNotifications}
                label="Notificações no app"
                description="Receba feedback visual sobre suas ações."
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Danger zone */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-danger/20">
          <CardHeader>
            <CardTitle>Sessão</CardTitle>
            <CardDescription>
              Encerre sua sessão neste dispositivo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="danger"
              onClick={() => setConfirmLogout(true)}
              leftIcon={<LogOut className="h-4 w-4" />}
            >
              Sair da conta
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      <ConfirmDialog
        open={confirmLogout}
        title="Sair da conta?"
        description="Você precisará entrar novamente para acessar seu dashboard."
        confirmLabel="Sair"
        onConfirm={handleLogout}
        onCancel={() => setConfirmLogout(false)}
      />
    </div>
  );
}
