import { Text, View, ScrollView } from 'react-native';
import ButtonPrimary from '../components/ButtonPrimary';
import { Screen } from '../components/Screen';
import { words } from '../../data/words';
import { colors, spacing, typography } from '../theme/theme';

export default function HomeScreen({ navigation }) {
  const categories = Object.keys(words);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingVertical: spacing.xl }}>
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
        }}>
          <Text style={{
            color: colors.secondary,
            ...typography.title,
            textAlign: 'center',
            marginBottom: spacing.sm,
          }}>
            🕵️ EL IMPOSTOR
          </Text>
          <Text style={{
            color: colors.textSecondary,
            ...typography.subtitle,
            textAlign: 'center',
          }}>
            Encuentra al infiltrado
          </Text>
        </View>

        <Text style={{
          color: colors.text,
          ...typography.subtitle,
          marginBottom: spacing.md,
          textAlign: 'center',
        }}>
          Selecciona una categoría:
        </Text>

        <View style={{ width: '100%', paddingHorizontal: spacing.md }}>
          {categories.map((category, index) => (
            <ButtonPrimary
              key={category}
              title={`${category}`}
              onPress={() => navigation.navigate('Players', { category })}
              style={{ marginBottom: spacing.sm }}
            />
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}
