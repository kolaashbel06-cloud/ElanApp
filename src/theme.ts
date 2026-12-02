export const COLORS = {
  background: '#0F1115',
  surface: '#1A1D24',
  primary: '#E07A5F',
  textPrimary: '#F8F9FA',
  textSecondary: '#9CA3AF',
  border: '#2D3748',
  success: '#10B981',
};

export const GRADIENTS = {
  primary: ['#E07A5F', '#D97706'] as const,
  dark: ['#0F1115', '#1A1D24'] as const,
};

export const TYPOGRAPHY = {
  title: { fontSize: 32, fontWeight: '800' as const, color: COLORS.textPrimary, letterSpacing: -0.5 },
  subtitle: { fontSize: 16, fontWeight: '500' as const, color: COLORS.textSecondary },
  body: { fontSize: 15, color: COLORS.textPrimary },
  button: { fontSize: 16, fontWeight: '700' as const, color: '#FFF' },
};
