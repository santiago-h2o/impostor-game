import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Screen } from '../components/Screen';
import ButtonPrimary from '../components/ButtonPrimary';
import { colors, spacing, typography, shadows } from '../theme/theme';

export default function GameScreen({ navigation, route }) {
  const { game, votingEnabled = true } = route.params;

  const totalPlayers = game.length;
  const impostorCount = game.filter(p => p.isImpostor).length;
  const regularPlayers = totalPlayers - impostorCount;

  return (
    <Screen>
      <ScrollView 
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Card */}
        <View style={styles.headerCard}>
          <Text style={styles.headerIcon}>🎮</Text>
          <Text style={styles.headerTitle}>¡El Juego Comienza!</Text>
          <View style={styles.divider} />
          <Text style={styles.headerSubtitle}>
            Todos conocen su palabra. Es hora de descubrir al impostor
          </Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, styles.statCardPrimary]}>
            <Text style={styles.statIcon}>👥</Text>
            <Text style={styles.statNumber}>{regularPlayers}</Text>
            <Text style={styles.statLabel}>Jugadores</Text>
          </View>

          <View style={[styles.statCard, styles.statCardDanger]}>
            <Text style={styles.statIcon}>🎭</Text>
            <Text style={styles.statNumber}>{impostorCount}</Text>
            <Text style={styles.statLabel}>Impostor{impostorCount > 1 ? 'es' : ''}</Text>
          </View>
        </View>

        {/* Main Discussion Card */}
        <View style={styles.discussionCard}>
          <View style={styles.discussionHeader}>
            <View style={styles.discussionIconContainer}>
              <Text style={styles.discussionIcon}>🗣️</Text>
            </View>
            <Text style={styles.discussionTitle}>Fase de Discusión</Text>
          </View>

          <View style={styles.discussionContent}>
            <Text style={styles.discussionDescription}>
              Hagan turnos para describir la palabra sin ser demasiado específicos. 
              El impostor intentará pasar desapercibido.
            </Text>
          </View>
        </View>

        {/* Instructions */}
        <View style={styles.instructionsCard}>
          <Text style={styles.instructionsTitle}>📋 Reglas de la Discusión</Text>
          
          <View style={styles.ruleItem}>
            <View style={styles.ruleNumber}>
              <Text style={styles.ruleNumberText}>1</Text>
            </View>
            <Text style={styles.ruleText}>
              Cada jugador debe dar pistas sobre la palabra sin revelarla directamente
            </Text>
          </View>

          <View style={styles.ruleItem}>
            <View style={styles.ruleNumber}>
              <Text style={styles.ruleNumberText}>2</Text>
            </View>
            <Text style={styles.ruleText}>
              El impostor debe fingir que conoce la palabra e intentar descubrirla
            </Text>
          </View>

          <View style={styles.ruleItem}>
            <View style={styles.ruleNumber}>
              <Text style={styles.ruleNumberText}>3</Text>
            </View>
            <Text style={styles.ruleText}>
              Presten atención a respuestas vagas o dudosas que puedan delatar al impostor
            </Text>
          </View>
        </View>

        {/* Players List */}
        <View style={styles.playersCard}>
          <Text style={styles.playersTitle}>👥 Jugadores en Partida</Text>
          <View style={styles.playersList}>
            {game.map((player, index) => (
              <View key={index} style={styles.playerChip}>
                <View style={styles.playerChipNumber}>
                  <Text style={styles.playerChipNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.playerChipName}>{player.name}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Tips Card */}
        <View style={styles.tipsCard}>
          <Text style={styles.tipsIcon}>💡</Text>
          <View style={styles.tipsContent}>
            <Text style={styles.tipsTitle}>Consejo</Text>
            <Text style={styles.tipsText}>
              Tómense su tiempo para discutir. Una buena conversación hace el juego más divertido.
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          {votingEnabled ? (
            <ButtonPrimary
              title="Iniciar Votación →"
              onPress={() => navigation.navigate('Vote', { game })}
            />
          ) : (
            <View style={styles.noVotingCard}>
              <Text style={styles.noVotingIcon}>🎲</Text>
              <View style={styles.noVotingContent}>
                <Text style={styles.noVotingTitle}>Modo Sin Votación</Text>
                <Text style={styles.noVotingText}>
                  Descubran al impostor mediante la discusión. Cuando terminen, decidan en grupo quién es el impostor.
                </Text>
              </View>
            </View>
          )}

          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('Home')}
            activeOpacity={0.7}
          >
            <Text style={styles.secondaryButtonText}>Salir del Juego</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  headerCard: {
    backgroundColor: colors.surface,
    padding: spacing.xl,
    borderRadius: 24,
    marginBottom: spacing.lg,
    alignItems: 'center',
    ...shadows.medium,
    borderWidth: 1,
    borderColor: colors.primary + '30',
  },
  headerIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  divider: {
    width: 60,
    height: 4,
    backgroundColor: colors.accent,
    borderRadius: 2,
    marginVertical: spacing.md,
  },
  headerSubtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  statsContainer: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    padding: spacing.lg,
    borderRadius: 20,
    alignItems: 'center',
    ...shadows.light,
    borderWidth: 2,
  },
  statCardPrimary: {
    backgroundColor: colors.primary + '15',
    borderColor: colors.primary + '40',
  },
  statCardDanger: {
    backgroundColor: colors.danger + '15',
    borderColor: colors.danger + '40',
  },
  statIcon: {
    fontSize: 32,
    marginBottom: spacing.xs,
  },
  statNumber: {
    fontSize: 36,
    fontWeight: '900',
    color: colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  discussionCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.lg,
    ...shadows.medium,
    borderWidth: 2,
    borderColor: colors.accent + '40',
  },
  discussionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  discussionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  discussionIcon: {
    fontSize: 24,
  },
  discussionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    flex: 1,
  },
  discussionContent: {
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.textSecondary + '20',
  },
  discussionDescription: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  instructionsCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.lg,
    ...shadows.light,
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  ruleItem: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    alignItems: 'flex-start',
  },
  ruleNumber: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.secondary + '30',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
    marginTop: 2,
  },
  ruleNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  ruleText: {
    flex: 1,
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  playersCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.lg,
    ...shadows.light,
  },
  playersTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  playersList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  playerChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary + '20',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary + '40',
  },
  playerChipNumber: {
    width: 20,
    height: 20,
    borderRadius: 6,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.xs,
  },
  playerChipNumberText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.text,
  },
  playerChipName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  tipsCard: {
    flexDirection: 'row',
    backgroundColor: colors.secondary + '15',
    padding: spacing.md,
    borderRadius: 16,
    marginBottom: spacing.lg,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary,
  },
  tipsIcon: {
    fontSize: 28,
    marginRight: spacing.md,
  },
  tipsContent: {
    flex: 1,
  },
  tipsTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  tipsText: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  actionsContainer: {
    gap: spacing.sm,
  },
  noVotingCard: {
    backgroundColor: colors.accent + '15',
    padding: spacing.lg,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.accent + '40',
  },
  noVotingIcon: {
    fontSize: 40,
    marginRight: spacing.md,
  },
  noVotingContent: {
    flex: 1,
  },
  noVotingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  noVotingText: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  secondaryButton: {
    backgroundColor: colors.surface,
    paddingVertical: spacing.md,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.textSecondary + '30',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});