import { View, Text, TouchableOpacity, Animated, StyleSheet, Vibration } from 'react-native';
import { useState, useRef } from 'react';

import { Screen } from '../components/Screen';
import ButtonPrimary from '../components/ButtonPrimary';
import { createGame } from '../../utils/gameLogic';
import { words } from '../../data/words';
import { colors, spacing, typography, shadows } from '../theme/theme';

export default function WordScreen({ route, navigation }) {
  const { players, names, category, votingEnabled = true } = route.params;

  // Estado del juego
  const [game] = useState(createGame(players, category, words, names));
  const [current, setCurrent] = useState(0);
  const [showWord, setShowWord] = useState(false);
  
  // Animaciones
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const player = game[current];

  // Mostrar palabra con animación y vibración
  const revealWord = () => {
    setShowWord(true);
    
    // Vibración diferente según si es impostor o no
    if (player.isImpostor) {
      // Vibración más dramática para el impostor
      Vibration.vibrate([0, 100, 50, 100, 50, 200]);
    } else {
      // Vibración suave para jugador normal
      Vibration.vibrate(100);
    }

    // Animación de aparición
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Animación de pulso después de aparecer
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    });
  };

  // Pasar al siguiente jugador
  const nextPlayer = () => {
    // Vibración de confirmación
    Vibration.vibrate(50);
    
    setShowWord(false);
    fadeAnim.setValue(0);
    scaleAnim.setValue(0.3);
    pulseAnim.stopAnimation();
    pulseAnim.setValue(1);

    if (current + 1 < players) {
      setCurrent(current + 1);
    } else {
      navigation.navigate('Game', { game, votingEnabled });
    }
  };

  const progress = ((current + 1) / players) * 100;

  return (
    <Screen>
      <View style={styles.container}>
        {/* Barra de progreso */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>
            Jugador {current + 1} de {players}
          </Text>
        </View>

        {/* Contenido principal */}
        <View style={styles.content}>
          {/* Card del jugador actual */}
          <View style={styles.playerCard}>
            <View style={styles.playerIconContainer}>
              <Text style={styles.playerIcon}>👤</Text>
            </View>
            <View>
              <Text style={styles.playerLabel}>Turno de:</Text>
              <Text style={styles.playerName}>{player.name}</Text>
            </View>
          </View>

          {/* Contenido principal */}
          {!showWord ? (
            <View style={styles.revealContainer}>
              <View style={styles.instructionCard}>
                <Text style={styles.instructionIcon}>🔒</Text>
                <Text style={styles.instructionTitle}>¡Mantén el secreto!</Text>
                <Text style={styles.instructionText}>
                  Asegúrate de que nadie más pueda ver la pantalla antes de revelar tu palabra
                </Text>
              </View>

              <TouchableOpacity
                onPress={revealWord}
                style={styles.revealButton}
                activeOpacity={0.8}
              >
                <Text style={styles.revealButtonIcon}>👁️</Text>
                <Text style={styles.revealButtonText}>Ver Mi Palabra</Text>
              </TouchableOpacity>

              <View style={styles.hintCard}>
                <Text style={styles.hintText}>
                  💡 Presiona el botón cuando estés listo
                </Text>
              </View>
            </View>
          ) : (
            <View style={styles.wordRevealContainer}>
              {/* Palabra revelada con animación */}
              <Animated.View 
                style={[
                  styles.wordCard,
                  player.isImpostor && styles.impostorCard,
                  {
                    opacity: fadeAnim,
                    transform: [
                      { scale: Animated.multiply(scaleAnim, pulseAnim) }
                    ],
                  },
                ]}
              >
                {player.isImpostor ? (
                  <>
                    <Text style={styles.impostorIcon}>🎭</Text>
                    <Text style={styles.impostorTitle}>¡ERES EL IMPOSTOR!</Text>
                    <Text style={styles.impostorSubtitle}>
                      Intenta descubrir la palabra secreta sin ser descubierto
                    </Text>
                  </>
                ) : (
                  <>
                    <Text style={styles.wordLabel}>Tu palabra es:</Text>
                    <Text style={styles.word}>{player.word}</Text>
                    <View style={styles.categoryBadge}>
                      <Text style={styles.categoryBadgeText}>📁 {category}</Text>
                    </View>
                  </>
                )}
              </Animated.View>

              {/* Instrucciones para continuar */}
              <Animated.View style={[styles.nextInstructionCard, { opacity: fadeAnim }]}>
                <Text style={styles.nextInstructionIcon}>📱</Text>
                <Text style={styles.nextInstructionText}>
                  Memoriza tu {player.isImpostor ? 'rol' : 'palabra'} y pasa el teléfono al siguiente jugador
                </Text>
              </Animated.View>

              <ButtonPrimary
                title={current + 1 < players ? "Siguiente Jugador →" : "Comenzar Juego 🎮"}
                onPress={nextPlayer}
              />
            </View>
          )}
        </View>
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
    marginBottom: spacing.xl,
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
    backgroundColor: colors.secondary,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  playerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.xl,
    ...shadows.medium,
    borderWidth: 2,
    borderColor: colors.primary + '40',
  },
  playerIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: colors.primary + '30',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  playerIcon: {
    fontSize: 32,
  },
  playerLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  playerName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  revealContainer: {
    alignItems: 'center',
  },
  instructionCard: {
    backgroundColor: colors.surface,
    padding: spacing.xl,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: spacing.xl,
    ...shadows.light,
    borderWidth: 1,
    borderColor: colors.accent + '30',
  },
  instructionIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  instructionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  instructionText: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  revealButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    ...shadows.medium,
    marginBottom: spacing.md,
  },
  revealButtonIcon: {
    fontSize: 28,
    marginRight: spacing.sm,
  },
  revealButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  hintCard: {
    backgroundColor: colors.secondary + '15',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary,
  },
  hintText: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  wordRevealContainer: {
    alignItems: 'stretch',
  },
  wordCard: {
    backgroundColor: colors.surface,
    padding: spacing.xl,
    borderRadius: 24,
    alignItems: 'center',
    marginBottom: spacing.lg,
    ...shadows.medium,
    borderWidth: 3,
    borderColor: colors.secondary + '60',
  },
  impostorCard: {
    backgroundColor: colors.danger + '15',
    borderColor: colors.danger + '60',
  },
  wordLabel: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  word: {
    fontSize: 42,
    fontWeight: '900',
    color: colors.secondary,
    textAlign: 'center',
    marginVertical: spacing.md,
    letterSpacing: 2,
  },
  categoryBadge: {
    backgroundColor: colors.primary + '30',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: 12,
    marginTop: spacing.sm,
  },
  categoryBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  impostorIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  impostorTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: colors.danger,
    textAlign: 'center',
    marginBottom: spacing.sm,
    letterSpacing: 1,
  },
  impostorSubtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: spacing.sm,
  },
  nextInstructionCard: {
    backgroundColor: colors.accent + '15',
    padding: spacing.md,
    borderRadius: 16,
    marginBottom: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: colors.accent,
  },
  nextInstructionIcon: {
    fontSize: 24,
    marginRight: spacing.sm,
  },
  nextInstructionText: {
    flex: 1,
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});