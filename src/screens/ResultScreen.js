import { View, Text, ScrollView, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { useEffect, useRef } from 'react';
import { Screen } from '../components/Screen';
import ButtonPrimary from '../components/ButtonPrimary';
import { colors, spacing, typography, shadows } from '../theme/theme';

export default function ResultScreen({ navigation, route }) {
  const { game, winner, mostVoted, voteCounts = {} } = route.params;
  const impostor = game.find(player => player.isImpostor);
  const isCrewmatesWin = winner === 'Crewmates';

  // Animaciones
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const confettiAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animación de entrada
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Animación de confetti después
      Animated.loop(
        Animated.sequence([
          Animated.timing(confettiAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(confettiAnim, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();
    });
  }, []);

  // Ordenar jugadores por votos
  const sortedPlayers = [...game]
    .map((player, index) => ({
      ...player,
      id: index,
      votes: voteCounts[index] || 0,
    }))
    .sort((a, b) => b.votes - a.votes);

  const eliminatedPlayer = game.find(p => p.name === mostVoted);
  const wasImpostorEliminated = eliminatedPlayer?.isImpostor;

  return (
    <Screen>
      <ScrollView 
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Animated Result Header */}
        <Animated.View 
          style={[
            styles.resultCard,
            isCrewmatesWin ? styles.resultCardWin : styles.resultCardLose,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <Animated.Text 
            style={[
              styles.resultIcon,
              {
                transform: [{
                  rotate: confettiAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', '360deg'],
                  }),
                }],
              },
            ]}
          >
            {isCrewmatesWin ? '🎉' : '🎭'}
          </Animated.Text>
          
          <Text style={styles.resultTitle}>¡Fin del Juego!</Text>
          
          <View style={styles.winnerBadge}>
            <Text style={[
              styles.winnerText,
              isCrewmatesWin ? styles.winnerTextSuccess : styles.winnerTextDanger
            ]}>
              Ganaron los {winner}
            </Text>
          </View>
        </Animated.View>

        {/* Elimination Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryIcon}>
              {wasImpostorEliminated ? '✅' : '❌'}
            </Text>
            <Text style={styles.summaryTitle}>
              {wasImpostorEliminated ? 'Impostor Eliminado' : 'Jugador Eliminado'}
            </Text>
          </View>

          <View style={styles.eliminatedPlayerCard}>
            <View style={[
              styles.eliminatedAvatar,
              wasImpostorEliminated && styles.eliminatedAvatarImpostor
            ]}>
              <Text style={styles.eliminatedAvatarText}>
                {mostVoted.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={styles.eliminatedInfo}>
              <Text style={styles.eliminatedName}>{mostVoted}</Text>
              <Text style={styles.eliminatedStatus}>
                {wasImpostorEliminated ? '🎭 Era el impostor' : '👤 No era el impostor'}
              </Text>
            </View>
            <View style={styles.eliminatedVotes}>
              <Text style={styles.eliminatedVotesNumber}>
                {voteCounts[eliminatedPlayer?.id] || 0}
              </Text>
              <Text style={styles.eliminatedVotesLabel}>votos</Text>
            </View>
          </View>
        </View>

        {/* Impostor Reveal */}
        <View style={styles.impostorCard}>
          <Text style={styles.impostorTitle}>🎭 El Impostor Era:</Text>
          <View style={styles.impostorPlayerCard}>
            <View style={styles.impostorAvatar}>
              <Text style={styles.impostorAvatarText}>
                {impostor.name.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={styles.impostorInfo}>
              <Text style={styles.impostorName}>{impostor.name}</Text>
              {impostor.word && (
                <View style={styles.wordBadge}>
                  <Text style={styles.wordBadgeText}>
                    Palabra secreta: {impostor.word || 'N/A'}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Voting Results */}
        <View style={styles.votingCard}>
          <Text style={styles.votingTitle}>📊 Resultados de la Votación</Text>
          
          {sortedPlayers.map((player, index) => (
            <View 
              key={player.id} 
              style={[
                styles.voteResultItem,
                player.isImpostor && styles.voteResultItemImpostor,
                player.name === mostVoted && styles.voteResultItemEliminated,
              ]}
            >
              <View style={styles.voteResultLeft}>
                <View style={styles.rankBadge}>
                  <Text style={styles.rankText}>{index + 1}</Text>
                </View>
                
                <View style={[
                  styles.voteResultAvatar,
                  player.isImpostor && styles.voteResultAvatarImpostor,
                ]}>
                  <Text style={styles.voteResultAvatarText}>
                    {player.name.charAt(0).toUpperCase()}
                  </Text>
                </View>

                <View style={styles.voteResultInfo}>
                  <View style={styles.voteResultNameRow}>
                    <Text style={styles.voteResultName}>{player.name}</Text>
                    {player.isImpostor && (
                      <Text style={styles.impostorBadge}>🎭</Text>
                    )}
                  </View>
                  {player.name === mostVoted && (
                    <View style={styles.eliminatedBadge}>
                      <Text style={styles.eliminatedBadgeText}>Eliminado</Text>
                    </View>
                  )}
                </View>
              </View>

              <View style={styles.voteResultRight}>
                <View style={styles.votesBar}>
                  <View 
                    style={[
                      styles.votesBarFill,
                      { width: `${(player.votes / game.length) * 100}%` },
                      player.isImpostor && styles.votesBarFillImpostor,
                    ]}
                  />
                </View>
                <Text style={styles.voteResultVotes}>
                  {player.votes} voto{player.votes !== 1 ? 's' : ''}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Game Stats */}
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>📈 Estadísticas</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>👥</Text>
              <Text style={styles.statValue}>{game.length}</Text>
              <Text style={styles.statLabel}>Jugadores</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>🗳️</Text>
              <Text style={styles.statValue}>
                {Object.keys(voteCounts).length}
              </Text>
              <Text style={styles.statLabel}>Votos totales</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>🎯</Text>
              <Text style={styles.statValue}>
                {isCrewmatesWin ? '✓' : '✗'}
              </Text>
              <Text style={styles.statLabel}>Victoria</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <ButtonPrimary
            title="🎮 Jugar de Nuevo"
            onPress={() => navigation.navigate('Home')}
          />
          
          <TouchableOpacity 
            style={styles.shareButton}
            onPress={() => {
              // Aquí podrías implementar compartir resultados
              alert('¡Función de compartir próximamente!');
            }}
            activeOpacity={0.7}
          >
            <Text style={styles.shareButtonText}>📤 Compartir Resultados</Text>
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
  resultCard: {
    padding: spacing.xl,
    borderRadius: 24,
    marginBottom: spacing.lg,
    alignItems: 'center',
    ...shadows.medium,
    borderWidth: 3,
  },
  resultCardWin: {
    backgroundColor: colors.success + '15',
    borderColor: colors.success + '60',
  },
  resultCardLose: {
    backgroundColor: colors.danger + '15',
    borderColor: colors.danger + '60',
  },
  resultIcon: {
    fontSize: 80,
    marginBottom: spacing.md,
  },
  resultTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  winnerBadge: {
    backgroundColor: colors.surface,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: 16,
  },
  winnerText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  winnerTextSuccess: {
    color: colors.success,
  },
  winnerTextDanger: {
    color: colors.danger,
  },
  summaryCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.lg,
    ...shadows.light,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  summaryIcon: {
    fontSize: 32,
    marginRight: spacing.sm,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  eliminatedPlayerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: 16,
  },
  eliminatedAvatar: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  eliminatedAvatarImpostor: {
    backgroundColor: colors.danger,
  },
  eliminatedAvatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  eliminatedInfo: {
    flex: 1,
  },
  eliminatedName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  eliminatedStatus: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  eliminatedVotes: {
    alignItems: 'center',
  },
  eliminatedVotesNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.accent,
  },
  eliminatedVotesLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  impostorCard: {
    backgroundColor: colors.danger + '15',
    padding: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.lg,
    borderWidth: 2,
    borderColor: colors.danger + '40',
  },
  impostorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  impostorPlayerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 16,
  },
  impostorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  impostorAvatarText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  impostorInfo: {
    flex: 1,
  },
  impostorName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  wordBadge: {
    backgroundColor: colors.danger + '30',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  wordBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  votingCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.lg,
    ...shadows.light,
  },
  votingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  voteResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  voteResultItemImpostor: {
    borderColor: colors.danger + '40',
  },
  voteResultItemEliminated: {
    backgroundColor: colors.textSecondary + '15',
  },
  voteResultLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: spacing.md,
  },
  rankBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.secondary + '30',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  rankText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  voteResultAvatar: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  voteResultAvatarImpostor: {
    backgroundColor: colors.danger,
  },
  voteResultAvatarText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  voteResultInfo: {
    flex: 1,
  },
  voteResultNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  voteResultName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  impostorBadge: {
    fontSize: 16,
  },
  eliminatedBadge: {
    backgroundColor: colors.danger + '30',
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  eliminatedBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.danger,
  },
  voteResultRight: {
    alignItems: 'flex-end',
    minWidth: 80,
  },
  votesBar: {
    width: 70,
    height: 6,
    backgroundColor: colors.textSecondary + '20',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 4,
  },
  votesBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  votesBarFillImpostor: {
    backgroundColor: colors.danger,
  },
  voteResultVotes: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  statsCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.lg,
    ...shadows.light,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 32,
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  actionsContainer: {
    gap: spacing.sm,
  },
  shareButton: {
    backgroundColor: colors.surface,
    paddingVertical: spacing.md,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.secondary + '40',
  },
  shareButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
  },
});