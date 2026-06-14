import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, ListTodo, Mail, Target, User } from 'lucide-react';
import { useAuthStore } from '@/store/auth.store';
import { useTasksStore } from '@/store/tasks.store';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import { toast } from '@/store/toast.store';
import { computeStats } from '@/utils/stats';
import { useSettingsStore } from '@/store/settings.store';
import { formatDate } from '@/utils/format';

interface ProfileForm {
  name: string;
  email: string;
}

export function Profile() {
  const user = useAuthStore((s) => s.user);
  const updateUser = useAuthStore((s) => s.updateUser);
  const tasks = useTasksStore((s) => s.tasks);
  const [saving, setSaving] = useState(false);

  const weeklyGoal = useSettingsStore((s) => s.weeklyGoal);
  const stats = useMemo(
    () => computeStats(tasks, weeklyGoal),
    [tasks, weeklyGoal],
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<ProfileForm>({
    values: { name: user?.name ?? '', email: user?.email ?? '' },
  });

  const onSubmit = (data: ProfileForm) => {
    // The API spec exposes no profile-update endpoint, so we persist locally.
    setSaving(true);
    setTimeout(() => {
      updateUser({ name: data.name, email: data.email });
      setSaving(false);
      toast.success('Perfil atualizado', 'Suas informações foram salvas.');
    }, 500);
  };

  const overviewStats = [
    {
      label: 'Total de tarefas',
      value: stats.total,
      icon: ListTodo,
      color: 'from-indigo-500 to-violet-500',
    },
    {
      label: 'Concluídas',
      value: stats.completed,
      icon: CheckCircle2,
      color: 'from-emerald-500 to-teal-500',
    },
    {
      label: 'Taxa de conclusão',
      value: `${stats.completionRate}%`,
      icon: Target,
      color: 'from-fuchsia-500 to-pink-500',
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="overflow-hidden">
          <div className="relative h-28 bg-brand-gradient">
            <div className="absolute inset-0 bg-grid-pattern opacity-30 [background-size:24px_24px]" />
          </div>
          <div className="px-6 pb-6">
            <div className="-mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <Avatar
                  name={user?.name ?? 'Usuário'}
                  size="xl"
                  className="ring-4 ring-surface"
                />
                <div className="pb-1">
                  <h2 className="text-xl font-bold text-foreground">
                    {user?.name}
                  </h2>
                  <p className="flex items-center gap-1.5 text-sm text-muted">
                    <Mail className="h-3.5 w-3.5" />
                    {user?.email}
                  </p>
                </div>
              </div>
              {user?.createdAt && (
                <p className="flex items-center gap-1.5 text-xs text-muted">
                  <Calendar className="h-3.5 w-3.5" />
                  Membro desde {formatDate(user.createdAt)}
                </p>
              )}
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Stats overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {overviewStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
          >
            <Card className="flex items-center gap-3 p-4">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white ${stat.color}`}
              >
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-muted">{stat.label}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Edit form */}
      <Card>
        <CardHeader>
          <CardTitle>Informações pessoais</CardTitle>
          <CardDescription>
            Atualize seu nome e email exibidos na plataforma.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            <Input
              label="Nome"
              leftIcon={<User className="h-4 w-4" />}
              error={errors.name?.message}
              {...register('name', { required: 'Informe seu nome' })}
            />
            <Input
              label="Email"
              type="email"
              leftIcon={<Mail className="h-4 w-4" />}
              error={errors.email?.message}
              {...register('email', {
                required: 'Informe seu email',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Email inválido',
                },
              })}
            />
            <div className="flex justify-end pt-2">
              <Button type="submit" isLoading={saving} disabled={!isDirty}>
                Salvar alterações
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
