import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowRight, Lock, Mail } from 'lucide-react';
import { AuthLayout } from '@/layouts/AuthLayout';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/auth.store';
import { getApiErrorMessage } from '@/services/api';
import { toast } from '@/store/toast.store';

interface LoginForm {
  email: string;
  password: string;
}

interface LocationState {
  from?: { pathname: string };
}

export function Login() {
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const location = useLocation();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({ mode: 'onBlur' });

  const onSubmit = async (data: LoginForm) => {
    try {
      setSubmitting(true);
      await login(data);
      toast.success('Bem-vindo de volta!', 'Login realizado com sucesso.');
      const to =
        (location.state as LocationState | null)?.from?.pathname ??
        '/dashboard';
      navigate(to, { replace: true });
    } catch (error) {
      toast.error('Falha no login', getApiErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Entre na sua conta
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Bem-vindo de volta. Acesse seu painel de produtividade.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          label="Email"
          type="email"
          placeholder="voce@exemplo.com"
          autoComplete="email"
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

        <Input
          label="Senha"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.password?.message}
          {...register('password', {
            required: 'Informe sua senha',
            minLength: { value: 6, message: 'Mínimo de 6 caracteres' },
          })}
        />

        <Button
          type="submit"
          size="lg"
          className="w-full"
          isLoading={submitting}
          rightIcon={!submitting && <ArrowRight className="h-4 w-4" />}
        >
          Entrar
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Não tem uma conta?{' '}
        <Link
          to="/register"
          className="font-semibold text-brand-500 transition-colors hover:text-brand-400"
        >
          Criar conta
        </Link>
      </p>
    </AuthLayout>
  );
}
