import { View, Text } from 'react-native';
import { Screen } from '../components/Screen';
import ButtonPrimary from '../components/ButtonPrimary';
import { colors, spacing, typography } from '../theme/theme';

export default function GameScreen({ navigation, route }) {
  const { game } = route.params;

  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl }}>
        <View style={{
          backgroundColor: colors.card,
          padding: spacing.lg,
          borderRadius: 20,
          marginBottom: spacing.lg,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8,
          alignItems: 'center',
        }}>
          <Text style={{
            color: colors.accent,
            ...typography.title,
            textAlign: 'center',
            marginBottom: spacing.sm,
          }}>
            🗣️ Discusión
          </Text>
          <Text style={{
            color: colors.textSecondary,
            ...typography.body,
            textAlign: 'center',
          }}>
            Hablen y descubran al impostor
          </Text>
        </View>

        <ButtonPrimary
          title="Votar"
          onPress={() => navigation.navigate('Result', { game })}
        />
      </View>
    </Screen>
  );
}
