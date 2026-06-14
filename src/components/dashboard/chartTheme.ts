import { useThemeStore } from '@/store/theme.store';

export interface ChartTheme {
  grid: string;
  axis: string;
  text: string;
  tooltipBg: string;
  tooltipBorder: string;
}

/** Theme-aware colors for Recharts (which can't consume CSS variables). */
export function useChartTheme(): ChartTheme {
  const theme = useThemeStore((s) => s.theme);
  const dark = theme === 'dark';
  return {
    grid: dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)',
    axis: dark ? 'rgba(148,153,173,0.5)' : 'rgba(100,109,130,0.6)',
    text: dark ? '#94a1ad' : '#64748b',
    tooltipBg: dark ? 'rgba(18,18,27,0.95)' : 'rgba(255,255,255,0.98)',
    tooltipBorder: dark ? 'rgba(38,38,54,1)' : 'rgba(226,230,237,1)',
  };
}
