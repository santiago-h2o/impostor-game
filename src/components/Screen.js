import { LinearGradient } from 'expo-linear-gradient';

export function Screen({ children }) {
  return (
    <LinearGradient
      colors={['#020617', '#0F172A']}
      style={{ flex: 1, padding: 20 }}
    >
      {children}
    </LinearGradient>
  );
}
