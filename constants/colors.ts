import { useTheme } from '../context/ThemeContext';

export const useColors = () => {
  const { theme } = useTheme();

  return {
    primary: '#00C2FF',
    background: theme === 'dark' ? '#121212' : '#FFFFFF',
    card: theme === 'dark' ? '#1E1E1E' : '#FFFFFF',
    text: theme === 'dark' ? '#FFFFFF' : '#000000',
    textSecondary: theme === 'dark' ? '#AAAAAA' : '#666666',
    border: theme === 'dark' ? '#333333' : '#E0E0E0',
    lightGray: theme === 'dark' ? '#333333' : '#F5F5F5',
  };
};