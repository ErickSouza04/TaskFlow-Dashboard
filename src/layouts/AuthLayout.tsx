import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, TrendingUp } from 'lucide-react';
import { Logo } from '@/components/layout/Logo';

const HIGHLIGHTS = [
  {
    icon: TrendingUp,
    title: 'Analytics em tempo real',
    text: 'KPIs e gráficos que revelam sua produtividade instantaneamente.',
  },
  {
    icon: CheckCircle2,
    title: 'Fluxo sem fricção',
    text: 'Crie, organize e conclua tarefas com uma UX impecável.',
  },
  {
    icon: Sparkles,
    title: 'Acabamento premium',
    text: 'Uma experiência que parece um produto de verdade.',
  },
];

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Brand / showcase panel */}
      <div className="relative hidden w-1/2 overflow-hidden bg-[#0b0b12] lg:flex">
        <div className="absolute inset-0 bg-grid-pattern [background-size:32px_32px]" />
        <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-brand-600/30 blur-[120px]" />
        <div className="absolute -right-12 bottom-0 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="relative z-10 flex w-full flex-col justify-between p-12 xl:p-16">
          <Logo />

          <div className="max-w-md">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold leading-tight tracking-tight text-white xl:text-5xl"
            >
              Transforme tarefas em{' '}
              <span className="text-gradient">resultados</span>.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 text-lg text-slate-400"
            >
              O dashboard de produtividade que sua equipe vai querer abrir todos
              os dias.
            </motion.p>

            <div className="mt-10 space-y-5">
              {HIGHLIGHTS.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <item.icon className="h-5 w-5 text-brand-300" />
                  </div>
                  <div>
                    <p className="font-medium text-white">{item.title}</p>
                    <p className="text-sm text-slate-400">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} TaskFlow. Construído para times de alta
            performance.
          </p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-col items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="mb-8 lg:hidden">
          <Logo size={40} />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
