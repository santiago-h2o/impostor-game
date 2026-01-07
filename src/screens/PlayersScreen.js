import { Text, View, TextInput, ScrollView } from 'react-native';
import ButtonPrimary from '../components/ButtonPrimary';
import { Screen } from '../components/Screen';
import { useState, useEffect } from 'react';
import { colors, spacing, typography } from '../theme/theme';

export default function PlayersScreen({ navigation, route }) {
  const { category } = route.params;
  const [players, setPlayers] = useState(4);
  const [names, setNames] = useState([]);

  useEffect(() => {
    setNames(Array.from({ length: players }, (_, i) => `Jugador ${i + 1}`));
  }, [players]);

  const updateName = (index, name) => {
    const newNames = [...names];
    newNames[index] = name;
    setNames(newNames);
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingVertical: spacing.xl, paddingHorizontal: spacing.md }}>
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
            color: colors.text,
            ...typography.title,
            textAlign: 'center',
            marginBottom: spacing.sm,
          }}>
            👥 Jugadores
          </Text>
          <Text style={{
            color: colors.accent,
            ...typography.subtitle,
            textAlign: 'center',
          }}>
            Categoría: {category}
          </Text>
        </View>

        <View style={{
          backgroundColor: colors.bgSecondary,
          padding: spacing.md,
          borderRadius: 16,
          marginBottom: spacing.lg,
          alignItems: 'center',
        }}>
          <Text style={{
            color: colors.text,
            ...typography.subtitle,
            marginBottom: spacing.sm,
          }}>
            Número de jugadores
          </Text>
          <Text style={{
            color: colors.secondary,
            fontSize: 60,
            fontWeight: '800',
            marginVertical: spacing.md,
          }}>
            {players}
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <ButtonPrimary
              title="-"
              onPress={() => setPlayers(Math.max(players - 1, 3))}
              style={{ marginRight: spacing.sm, marginTop: 0 }}
            />
            <ButtonPrimary
              title="+"
              onPress={() => setPlayers(Math.min(players + 1, 10))}
              style={{ marginTop: 0 }}
            />
          </View>
        </View>

        <Text style={{
          color: colors.text,
          ...typography.subtitle,
          marginBottom: spacing.md,
        }}>
          Nombres de los jugadores:
        </Text>

        {names.map((name, index) => (
          <TextInput
            key={index}
            style={{
              backgroundColor: colors.bgSecondary,
              color: colors.text,
              padding: spacing.md,
              borderRadius: 12,
              width: '100%',
              marginBottom: spacing.sm,
              fontSize: 16,
              borderWidth: 1,
              borderColor: colors.card,
            }}
            value={name}
            onChangeText={(text) => updateName(index, text)}
            placeholder={`Jugador ${index + 1}`}
            placeholderTextColor={colors.textSecondary}
          />
        ))}

        <ButtonPrimary
          title="Continuar"
          onPress={() => navigation.navigate('Word', { players, names, category })}
          style={{ marginTop: spacing.lg }}
        />
      </ScrollView>
    </Screen>
  );
}
