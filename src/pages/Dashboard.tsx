import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ListTodo,
  Loader,
  Plus,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useTasksStore } from '@/store/tasks.store';
import { useAuthStore } from '@/store/auth.store';
import { useSettingsStore } from '@/store/settings.store';
import {
  computeStats,
  performanceTrend,
  priorityDistribution,
  productivityTrend,
  statusDistribution,
  weeklyCompletions,
} from '@/utils/stats';
import { KpiCard } from '@/components/dashboard/KpiCard';
import { ChartCard } from '@/components/dashboard/ChartCard';
import { GoalRing } from '@/components/dashboard/GoalRing';
import { ProductivityChart } from '@/components/dashboard/charts/ProductivityChart';
import { StatusDonutChart } from '@/components/dashboard/charts/StatusDonutChart';
import { PriorityBarChart } from '@/components/dashboard/charts/PriorityBarChart';
import { WeeklyCompletionsChart } from '@/components/dashboard/charts/WeeklyCompletionsChart';
import { PerformanceTrendChart } from '@/components/dashboard/charts/PerformanceTrendChart';
import { Skeleton } from '@/components/ui/Skeleton';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-[132px] rounded-2xl" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Skeleton className="h-[360px] rounded-2xl lg:col-span-2" />
        <Skeleton className="h-[360px] rounded-2xl" />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-[300px] rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

export function Dashboard() {
  const { tasks, isLoading, isLoaded, error, fetchTasks } = useTasksStore();
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();
  const weeklyGoal = useSettingsStore((s) => s.weeklyGoal);

  useEffect(() => {
    if (!isLoaded) void fetchTasks().catch(() => undefined);
  }, [isLoaded, fetchTasks]);

  const stats = useMemo(
    () => computeStats(tasks, weeklyGoal),
    [tasks, weeklyGoal],
  );
  const trend = useMemo(() => productivityTrend(tasks, 14), [tasks]);
  const statusData = useMemo(() => statusDistribution(tasks), [tasks]);
  const priorityData = useMemo(() => priorityDistribution(tasks), [tasks]);
  const weeklyData = useMemo(() => weeklyCompletions(tasks), [tasks]);
  const perfData = useMemo(() => performanceTrend(tasks, 6), [tasks]);

  if (isLoading && !isLoaded) return <DashboardSkeleton />;

  if (error && !isLoaded) {
    return (
      <EmptyState
        icon={AlertCircle}
        title="Não foi possível carregar os dados"
        description={error}
        action={
          <Button onClick={() => void fetchTasks()}>Tentar novamente</Button>
        }
      />
    );
  }

  const firstName = user?.name?.split(' ')[0] ?? 'por aqui';

  return (
    <div className="space-y-6">
      {/* Greeting / hero */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
      >
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Olá, {firstName} 👋
          </h2>
          <p className="mt-1 text-sm text-muted">
            Aqui está o panorama da sua produtividade.
          </p>
        </div>
        <Button
          onClick={() => navigate('/tasks?new=1')}
          leftIcon={<Plus className="h-4 w-4" />}
        >
          Nova tarefa
        </Button>
      </motion.div>

      {tasks.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface">
          <EmptyState
            icon={ListTodo}
            title="Comece criando sua primeira tarefa"
            description="Assim que você adicionar tarefas, este painel ganha vida com KPIs e gráficos em tempo real."
            action={
              <Button
                onClick={() => navigate('/tasks?new=1')}
                leftIcon={<Plus className="h-4 w-4" />}
              >
                Criar tarefa
              </Button>
            }
          />
        </div>
      ) : (
        <>
          {/* KPIs */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <KpiCard
              label="Total de tarefas"
              value={stats.total}
              icon={ListTodo}
              accent="from-indigo-500 to-violet-500"
              hint={`${stats.dueToday} para hoje`}
              delay={0}
            />
            <KpiCard
              label="Pendentes"
              value={stats.pending}
              icon={Clock}
              accent="from-amber-500 to-orange-500"
              hint={`${stats.overdue} atrasadas`}
              delay={0.05}
            />
            <KpiCard
              label="Em andamento"
              value={stats.inProgress}
              icon={Loader}
              accent="from-sky-500 to-blue-500"
              delay={0.1}
            />
            <KpiCard
              label="Concluídas"
              value={stats.completed}
              icon={CheckCircle2}
              accent="from-emerald-500 to-teal-500"
              hint={`${stats.completedThisWeek} esta semana`}
              delay={0.15}
            />
          </div>

          {/* Secondary KPIs */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <KpiCard
              label="Taxa de conclusão"
              value={`${stats.completionRate}%`}
              icon={Target}
              accent="from-fuchsia-500 to-pink-500"
              delay={0.2}
            />
            <KpiCard
              label="Produtividade semanal"
              value={stats.completedThisWeek}
              icon={TrendingUp}
              accent="from-violet-500 to-purple-500"
              hint="tarefas concluídas"
              delay={0.25}
            />
            <KpiCard
              label="Produtividade mensal"
              value={stats.completedThisMonth}
              icon={TrendingUp}
              accent="from-cyan-500 to-sky-500"
              hint="últimos 30 dias"
              delay={0.3}
            />
            <KpiCard
              label="Alta prioridade"
              value={stats.highPriority}
              icon={AlertCircle}
              accent="from-rose-500 to-red-500"
              hint="em aberto"
              delay={0.35}
            />
          </div>

          {/* Main charts */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <ChartCard
              title="Evolução de produtividade"
              subtitle="Tarefas criadas e concluídas (14 dias)"
              className="lg:col-span-2"
              delay={0.1}
            >
              <ProductivityChart data={trend} />
            </ChartCard>

            <ChartCard
              title="Meta semanal"
              subtitle="Progresso rumo ao seu objetivo"
              delay={0.15}
            >
              <GoalRing
                progress={stats.weeklyGoalProgress}
                current={stats.completedThisWeek}
                goal={stats.weeklyGoal}
              />
              <p className="mt-2 text-center text-xs text-muted">
                {stats.weeklyGoalProgress >= 100
                  ? 'Meta atingida! Excelente trabalho 🎉'
                  : `Faltam ${Math.max(
                      0,
                      stats.weeklyGoal - stats.completedThisWeek,
                    )} tarefas para sua meta.`}
              </p>
            </ChartCard>
          </div>

          {/* Distribution charts */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <ChartCard
              title="Distribuição por status"
              subtitle="Como suas tarefas estão divididas"
              delay={0.1}
            >
              <StatusDonutChart data={statusData} />
            </ChartCard>
            <ChartCard
              title="Distribuição por prioridade"
              subtitle="Onde está o seu foco"
              delay={0.15}
            >
              <PriorityBarChart data={priorityData} />
            </ChartCard>
            <ChartCard
              title="Conclusões por período"
              subtitle="Concluídas a cada dia desta semana"
              delay={0.2}
            >
              <WeeklyCompletionsChart data={weeklyData} />
            </ChartCard>
          </div>

          {/* Trend */}
          <ChartCard
            title="Tendência de desempenho"
            subtitle="Comparativo semanal de criadas vs. concluídas (6 semanas)"
            delay={0.1}
          >
            <PerformanceTrendChart data={perfData} />
          </ChartCard>
        </>
      )}
    </div>
  );
}
