// src/theme/theme.js
export const colors = {
  primary: '#6200EE', // Violeta vibrante para acentos
  secondary: '#03DAC6', // Cian para contrastes
  background: '#121212', // Fondo oscuro moderno
  surface: '#1E1E1E', // Superficies elevadas
  text: '#FFFFFF',
  textSecondary: '#B3B3B3',
  success: '#4CAF50', // Verde vivo
  danger: '#F44336', // Rojo intenso
  accent: '#FF9800', // Naranja para acciones
  error: '#E91E63', // Rosa para errores
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const typography = {
  title: { fontSize: 28, fontWeight: 'bold', fontFamily: 'Roboto-Bold' }, // Usa fuentes modernas como Roboto
  subtitle: { fontSize: 20, fontWeight: '600', fontFamily: 'Roboto-Medium' },
  body: { fontSize: 16, fontWeight: 'normal', fontFamily: 'Roboto-Regular' },
  caption: { fontSize: 14, fontWeight: 'normal', fontFamily: 'Roboto-Regular' },
  button: { fontSize: 16, fontWeight: '600', fontFamily: 'Roboto-Medium' },
};

export const shadows = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
};