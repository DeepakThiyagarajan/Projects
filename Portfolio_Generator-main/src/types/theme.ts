export type ColorTheme = {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  heading: string;
};

export const colorThemes = {
  modern: {
    name: 'Modern Professional',
    primary: '#2563eb', // Blue
    secondary: '#1e40af', // Darker Blue
    accent: '#3b82f6', // Light Blue
    background: '#ffffff',
    text: '#1f2937',
    heading: '#111827'
  },
  elegant: {
    name: 'Elegant Dark',
    primary: '#6366f1', // Indigo
    secondary: '#4f46e5',
    accent: '#818cf8',
    background: '#1f2937',
    text: '#f3f4f6',
    heading: '#ffffff'
  },
  minimal: {
    name: 'Minimal Light',
    primary: '#374151', // Gray
    secondary: '#111827',
    accent: '#4b5563',
    background: '#f9fafb',
    text: '#1f2937',
    heading: '#111827'
  },
  creative: {
    name: 'Creative Bold',
    primary: '#7c3aed', // Purple
    secondary: '#5b21b6',
    accent: '#8b5cf6',
    background: '#ffffff',
    text: '#1f2937',
    heading: '#111827'
  },
  corporate: {
    name: 'Corporate Trust',
    primary: '#0284c7', // Sky Blue
    secondary: '#0369a1',
    accent: '#0ea5e9',
    background: '#ffffff',
    text: '#334155',
    heading: '#0f172a'
  }
} as const;