import { useTheme } from './useTheme';

interface ThemeColors {
  background: string;
  cardBackground: string;
  text: string;
  textSecondary: string;
  border: string;
  shadow: string;
  hover: string;
  primary: string;
  success: string;
  warning: string;
  error: string;
  code: string;
}

export const useThemeStyles = () => {
  const { mode } = useTheme();
  const isDark = mode === 'dark';

  const colors: ThemeColors = {
    background: isDark ? '#141414' : '#ffffff',
    cardBackground: isDark ? '#1f1f1f' : '#ffffff',
    text: isDark ? 'rgba(255, 255, 255, 0.85)' : 'rgba(0, 0, 0, 0.85)',
    textSecondary: isDark ? 'rgba(255, 255, 255, 0.45)' : 'rgba(0, 0, 0, 0.45)',
    border: isDark ? '#434343' : '#d9d9d9',
    shadow: isDark ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.06)',
    hover: isDark ? '#262626' : '#f5f5f5',
    primary: isDark ? '#177ddc' : '#1890ff',
    success: isDark ? '#49aa19' : '#52c41a',
    warning: isDark ? '#d89614' : '#faad14',
    error: isDark ? '#a61d24' : '#ff4d4f',
    code: isDark ? '#1f1f1f' : '#f5f5f5',
  };

  return { colors, isDark, mode };
};
