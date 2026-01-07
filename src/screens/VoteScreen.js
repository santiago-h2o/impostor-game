import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Animated } from 'react-native';
import { useState, useRef, useEffect } from 'react';
import { Screen } from '../components/Screen';
import ButtonPrimary from '../components/ButtonPrimary';
import { colors, spacing, typography, shadows } from '../theme/theme';

export default function VoteScreen({ navigation, route }) {
  const { game } = route.params;
  const [votes, setVotes] = useState({});
  const [currentVoter, setCurrentVoter] = useState(0);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    // Animación de entrada cada vez que cambia el votante
    fadeAnim.setValue(0);
    scaleAnim.setValue(0.95);
    
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, [currentVoter]);

  const selectPlayer = (index) => {
    setSelectedPlayer(index);
  };

  const confirmVote = () => {
    if (selectedPlayer === null) return;

    const votedId = selectedPlayer;
    const newVotes = { ...votes, [currentVoter]: votedId };
    setVotes(newVotes);
    setSelectedPlayer(null);

    if (currentVoter < game.length - 1) {
      setCurrentVoter(currentVoter + 1);
    } else {
      // Calcular resultado
      const voteCounts = {};
      Object.values(newVotes).forEach(id => {
        voteCounts[id] = (voteCounts[id] || 0) + 1;
      });
      
      const mostVoted = Object.keys(voteCounts).reduce((a, b) => 
        voteCounts[a] > voteCounts[b] ? a : b
      );
      
      const impostor = game.find(p => p.isImpostor);
      const winner = mostVoted == impostor.id ? 'Crewmates' : 'Impostor';
      
      navigation.navigate('Result', { 
        game, 
        winner, 
        mostVoted: game[mostVoted].name,
        voteCounts,
        votes: newVotes
      });
    }
  };

  const currentPlayer = game[currentVoter];
  const votesCount = Object.keys(votes).length;
  const progress = (votesCount / game.length) * 100;

  return (
    <Screen>
      <View style={styles.container}>
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>
            Voto {votesCount + 1} de {game.length}
          </Text>
        </View>

        {/* Current Voter Card */}
        <Animated.View 
          style={[
            styles.voterCard,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.voterIconContainer}>
            <Text style={styles.voterIcon}>🗳️</Text>
          </View>
          <View style={styles.voterInfo}>
            <Text style={styles.voterLabel}>Turno de votación</Text>
            <Text style={styles.voterName}>{currentPlayer.name}</Text>
          </View>
        </Animated.View>

        {/* Instructions */}
        <View style={styles.instructionsCard}>
          <Text style={styles.instructionsIcon}>👆</Text>
          <Text style={styles.instructionsText}>
            Selecciona a quién crees que es el impostor
          </Text>
        </View>

        {/* Players List */}
        <ScrollView 
          style={styles.playersList}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.playersListContent}
        >
          <Text style={styles.playersTitle}>Jugadores:</Text>
          
          {game.map((player, index) => {
            const isCurrentVoter = index === currentVoter;
            const isSelected = selectedPlayer === index;
            const hasVoted = Object.values(votes).filter(v => v === index).length;

            return (
              <TouchableOpacity
                key={index}
                onPress={() => !isCurrentVoter && selectPlayer(index)}
                disabled={isCurrentVoter}
                style={[
                  styles.playerCard,
                  isCurrentVoter && styles.playerCardDisabled,
                  isSelected && styles.playerCardSelected,
                ]}
                activeOpacity={0.7}
              >
                <View style={styles.playerCardLeft}>
                  <View style={[
                    styles.playerAvatar,
                    isCurrentVoter && styles.playerAvatarDisabled,
                    isSelected && styles.playerAvatarSelected,
                  ]}>
                    <Text style={styles.playerAvatarText}>
                      {player.name.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                  
                  <View style={styles.playerInfo}>
                    <Text style={[
                      styles.playerName,
                      isCurrentVoter && styles.playerNameDisabled,
                    ]}>
                      {player.name}
                    </Text>
                    {isCurrentVoter && (
                      <View style={styles.currentVoterBadge}>
                        <Text style={styles.currentVoterText}>Votando ahora</Text>
                      </View>
                    )}
                  </View>
                </View>

                <View style={styles.playerCardRight}>
                  {hasVoted > 0 && (
                    <View style={styles.votesCountBadge}>
                      <Text style={styles.votesCountText}>{hasVoted}</Text>
                      <Text style={styles.votesCountLabel}>voto{hasVoted > 1 ? 's' : ''}</Text>
                    </View>
                  )}
                  
                  {isSelected && (
                    <View style={styles.selectedIndicator}>
                      <Text style={styles.selectedIndicatorText}>✓</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Confirm Button */}
        {selectedPlayer !== null && (
          <Animated.View 
            style={[
              styles.confirmContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: Animated.multiply(fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [50, 0],
                }), 1) }],
              },
            ]}
          >
            <View style={styles.confirmInfo}>
              <Text style={styles.confirmText}>
                Votas por: <Text style={styles.confirmName}>{game[selectedPlayer].name}</Text>
              </Text>
            </View>
            <ButtonPrimary
              title="Confirmar Voto"
              onPress={confirmVote}
            />
          </Animated.View>
        )}

        {selectedPlayer === null && (
          <View style={styles.hintCard}>
            <Text style={styles.hintText}>
              💡 Selecciona un jugador para continuar
            </Text>
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
  },
  progressContainer: {
    marginBottom: spacing.lg,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.surface,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    textAlign: 'center',
  },
  voterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.md,
    ...shadows.medium,
    borderWidth: 2,
    borderColor: colors.accent + '40',
  },
  voterIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: colors.accent + '30',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  voterIcon: {
    fontSize: 32,
  },
  voterInfo: {
    flex: 1,
  },
  voterLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  voterName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  instructionsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary + '15',
    padding: spacing.md,
    borderRadius: 16,
    marginBottom: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  instructionsIcon: {
    fontSize: 24,
    marginRight: spacing.sm,
  },
  instructionsText: {
    flex: 1,
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  playersList: {
    flex: 1,
  },
  playersListContent: {
    paddingBottom: spacing.xl,
  },
  playersTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
    marginLeft: spacing.xs,
  },
  playerCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 16,
    marginBottom: spacing.sm,
    ...shadows.light,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  playerCardDisabled: {
    opacity: 0.5,
    backgroundColor: colors.textSecondary + '15',
  },
  playerCardSelected: {
    borderColor: colors.secondary,
    backgroundColor: colors.secondary + '15',
  },
  playerCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  playerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.primary + '40',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  playerAvatarDisabled: {
    backgroundColor: colors.textSecondary + '30',
  },
  playerAvatarSelected: {
    backgroundColor: colors.secondary,
  },
  playerAvatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  playerInfo: {
    flex: 1,
  },
  playerName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  playerNameDisabled: {
    color: colors.textSecondary,
  },
  currentVoterBadge: {
    backgroundColor: colors.accent + '30',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  currentVoterText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.accent,
  },
  playerCardRight: {
    alignItems: 'flex-end',
  },
  votesCountBadge: {
    backgroundColor: colors.primary + '30',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    minWidth: 50,
    alignItems: 'center',
  },
  votesCountText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  votesCountLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  selectedIndicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  selectedIndicatorText: {
    fontSize: 18,
    color: colors.text,
    fontWeight: 'bold',
  },
  confirmContainer: {
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  confirmInfo: {
    backgroundColor: colors.secondary + '15',
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary,
  },
  confirmText: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  confirmName: {
    fontWeight: 'bold',
    color: colors.secondary,
    fontSize: 16,
  },
  hintCard: {
    backgroundColor: colors.textSecondary + '15',
    padding: spacing.md,
    borderRadius: 12,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  hintText: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});