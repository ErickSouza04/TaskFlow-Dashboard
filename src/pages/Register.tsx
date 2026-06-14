import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowRight, Lock, Mail, User } from 'lucide-react';
import { AuthLayout } from '@/layouts/AuthLayout';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/auth.store';
import { getApiErrorMessage } from '@/services/api';
import { toast } from '@/store/toast.store';

interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export function Register() {
  const registerUser = useAuthStore((s) => s.register);
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterForm>({ mode: 'onBlur' });

  const password = watch('password');

  const onSubmit = async (data: RegisterForm) => {
    try {
      setSubmitting(true);
      await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
      });
      toast.success('Conta criada!', 'Sua jornada de produtividade começa agora.');
      navigate('/dashboard', { replace: true });
    } catch (error) {
      toast.error('Não foi possível registrar', getApiErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Crie sua conta
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Leva menos de um minuto. Comece a organizar suas tarefas.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          label="Nome"
          placeholder="Seu nome completo"
          autoComplete="name"
          leftIcon={<User className="h-4 w-4" />}
          error={errors.name?.message}
          {...register('name', {
            required: 'Informe seu nome',
            minLength: { value: 2, message: 'Nome muito curto' },
          })}
        />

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
          placeholder="Mínimo de 6 caracteres"
          autoComplete="new-password"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.password?.message}
          {...register('password', {
            required: 'Crie uma senha',
            minLength: { value: 6, message: 'Mínimo de 6 caracteres' },
          })}
        />

        <Input
          label="Confirmar senha"
          type="password"
          placeholder="Repita a senha"
          autoComplete="new-password"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.confirmPassword?.message}
          {...register('confirmPassword', {
            required: 'Confirme sua senha',
            validate: (value) =>
              value === password || 'As senhas não coincidem',
          })}
        />

        <Button
          type="submit"
          size="lg"
          className="w-full"
          isLoading={submitting}
          rightIcon={!submitting && <ArrowRight className="h-4 w-4" />}
        >
          Criar conta
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Já tem uma conta?{' '}
        <Link
          to="/login"
          className="font-semibold text-brand-500 transition-colors hover:text-brand-400"
        >
          Entrar
        </Link>
      </p>
    </AuthLayout>
  );
}
