import { useEffect } from 'react';
import { AppRoutes } from '@/routes/AppRoutes';
import { Toaster } from '@/components/ui/Toaster';
import { FullPageSpinner } from '@/components/ui/Spinner';
import { useAuthStore } from '@/store/auth.store';
import { useThemeStore } from '@/store/theme.store';

export default function App() {
  const hydrate = useAuthStore((s) => s.hydrate);
  const isInitializing = useAuthStore((s) => s.isInitializing);
  // Touch the theme store so persisted theme is applied on mount.
  useThemeStore((s) => s.theme);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (isInitializing) {
    return <FullPageSpinner label="Carregando sua área de trabalho..." />;
  }

  return (
    <>
      <AppRoutes />
      <Toaster />
    </>
  );
}
