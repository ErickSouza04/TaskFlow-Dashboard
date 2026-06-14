import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/layout/Logo';
import { useAuthStore } from '@/store/auth.store';

export function NotFound() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 text-center">
      <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px]" />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.15] [background-size:32px_32px]" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 flex flex-col items-center"
      >
        <Logo size={44} />

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-10 bg-brand-gradient bg-clip-text text-8xl font-extrabold tracking-tight text-transparent sm:text-9xl"
        >
          404
        </motion.h1>

        <h2 className="mt-4 text-2xl font-bold text-foreground">
          Página não encontrada
        </h2>
        <p className="mt-2 max-w-md text-muted">
          A página que você procura não existe ou foi movida. Vamos te levar de
          volta ao caminho certo.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            variant="secondary"
            onClick={() => navigate(-1)}
            leftIcon={<ArrowLeft className="h-4 w-4" />}
          >
            Voltar
          </Button>
          <Button
            onClick={() => navigate(isAuthenticated ? '/dashboard' : '/login')}
            leftIcon={<Home className="h-4 w-4" />}
          >
            {isAuthenticated ? 'Ir para o dashboard' : 'Ir para o login'}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
