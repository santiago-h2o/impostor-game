import { Text, View, TextInput, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import ButtonPrimary from '../components/ButtonPrimary';
import { Screen } from '../components/Screen';
import { useState, useEffect } from 'react';
import { colors, spacing, typography, shadows } from '../theme/theme';
import { Switch } from 'react-native';

export default function PlayersScreen({ navigation, route }) {
  const { category } = route.params;
  const [players, setPlayers] = useState(4);
  const [names, setNames] = useState([]);
  const [votingEnabled, setVotingEnabled] = useState(true);

  useEffect(() => {
    setNames(Array.from({ length: players }, (_, i) => `Jugador ${i + 1}`));
  }, [players]);

  const updateName = (index, name) => {
    const newNames = [...names];
    newNames[index] = name;
    setNames(newNames);
  };

  const incrementPlayers = () => {
    setPlayers(Math.min(players + 1, 10));
  };

  const decrementPlayers = () => {
    setPlayers(Math.max(players - 1, 3));
  };

  return (
    <Screen>
      <ScrollView 
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header con botón de volver */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Text style={styles.backButtonText}>← Volver</Text>
          </TouchableOpacity>
        </View>

        {/* Card de título */}
        <View style={styles.titleCard}>
          <Text style={styles.title}>👥 Configurar Jugadores</Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryLabel}>Categoría:</Text>
            <Text style={styles.categoryText}>{category}</Text>
          </View>
        </View>

        {/* Selector de número de jugadores */}
        <View style={styles.playerCountCard}>
          <Text style={styles.sectionTitle}>Número de Jugadores</Text>
          <View style={styles.counterContainer}>
            <TouchableOpacity 
              style={[styles.counterButton, players <= 3 && styles.counterButtonDisabled]}
              onPress={decrementPlayers}
              activeOpacity={0.7}
              disabled={players <= 3}
            >
              <Text style={styles.counterButtonText}>−</Text>
            </TouchableOpacity>

            <View style={styles.playerNumberContainer}>
              <Text style={styles.playerNumber}>{players}</Text>
              <Text style={styles.playerLabel}>jugadores</Text>
            </View>

            <TouchableOpacity 
              style={[styles.counterButton, players >= 10 && styles.counterButtonDisabled]}
              onPress={incrementPlayers}
              activeOpacity={0.7}
              disabled={players >= 10}
            >
              <Text style={styles.counterButtonText}>+</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.rangeText}>Mínimo 3 - Máximo 10</Text>
        </View>

        {/* Lista de nombres */}
        <View style={styles.namesSection}>
          <View style={styles.namesSectionHeader}>
            <Text style={styles.sectionTitle}>Nombres de los Jugadores</Text>
            <Text style={styles.namesCount}>{names.length} jugadores</Text>
          </View>

          {names.map((name, index) => (
            <View key={index} style={styles.inputContainer}>
              <View style={styles.inputNumberBadge}>
                <Text style={styles.inputNumberText}>{index + 1}</Text>
              </View>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={(text) => updateName(index, text)}
                placeholder={`Jugador ${index + 1}`}
                placeholderTextColor={colors.textSecondary}
                maxLength={20}
              />
            </View>
          ))}
        </View>

        {/* Toggle de votaciones */}
        <View style={styles.settingCard}>
          <View style={styles.settingContent}>
            <View style={styles.settingIconContainer}>
              <Text style={styles.settingIcon}>🗳️</Text>
            </View>
            <View style={styles.settingTextContainer}>
              <Text style={styles.settingTitle}>Sistema de Votación</Text>
              <Text style={styles.settingDescription}>
                Permite votar para eliminar al impostor
              </Text>
            </View>
          </View>
          <Switch
            value={votingEnabled}
            onValueChange={setVotingEnabled}
            trackColor={{ false: colors.textSecondary + '50', true: colors.primary + '80' }}
            thumbColor={votingEnabled ? colors.secondary : colors.surface}
            ios_backgroundColor={colors.textSecondary + '50'}
          />
        </View>

        {/* Botón continuar */}
        <View style={styles.buttonContainer}>
          <ButtonPrimary
            title="Comenzar Juego →"
            onPress={() => navigation.navigate('Word', { players, names, category, votingEnabled })}
          />
        </View>

        {/* Footer info */}
        <View style={styles.footerInfo}>
          <Text style={styles.footerText}>
            💡 Asegúrate de que todos los jugadores tengan un nombre único
          </Text>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  header: {
    paddingTop: spacing.md,
    marginBottom: spacing.md,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 12,
    alignSelf: 'flex-start',
    ...shadows.light,
  },
  backButtonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  titleCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.lg,
    alignItems: 'center',
    ...shadows.medium,
    borderWidth: 1,
    borderColor: colors.primary + '30',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary + '20',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.primary + '40',
  },
  categoryLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginRight: spacing.xs,
  },
  categoryText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
  },
  playerCountCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.lg,
    alignItems: 'center',
    ...shadows.light,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  counterButton: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.light,
  },
  counterButtonDisabled: {
    backgroundColor: colors.textSecondary + '30',
    opacity: 0.5,
  },
  counterButtonText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
  },
  playerNumberContainer: {
    marginHorizontal: spacing.xl,
    alignItems: 'center',
  },
  playerNumber: {
    fontSize: 48,
    fontWeight: '800',
    color: colors.secondary,
  },
  playerLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  rangeText: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  namesSection: {
    marginBottom: spacing.lg,
  },
  namesSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  namesCount: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '600',
    backgroundColor: colors.secondary + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  inputNumberBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.primary + '30',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  inputNumberText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  input: {
    flex: 1,
    backgroundColor: colors.surface,
    color: colors.text,
    padding: spacing.md,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 2,
    borderColor: colors.primary + '30',
    ...shadows.light,
  },
  settingCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...shadows.light,
    borderWidth: 1,
    borderColor: colors.primary + '20',
  },
  settingContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  settingIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  settingIcon: {
    fontSize: 24,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  buttonContainer: {
    marginBottom: spacing.md,
  },
  footerInfo: {
    padding: spacing.md,
    backgroundColor: colors.secondary + '15',
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary,
  },
  footerText: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
});