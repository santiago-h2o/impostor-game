import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { useState, useRef } from 'react';

import { Screen } from '../components/Screen';
import ButtonPrimary from '../components/ButtonPrimary';
import { createGame } from '../../utils/gameLogic';
import { words } from '../../data/words';
import { colors, spacing, typography } from '../theme/theme';

export default function WordScreen({ route, navigation }) {
  const { players, names, category } = route.params;

  // Estado del juego
  const [game] = useState(createGame(players, category, words, names));
  const [current, setCurrent] = useState(0);
  const [showWord, setShowWord] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const player = game[current];

  // Mostrar palabra con animación
  const revealWord = () => {
    setShowWord(true);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  // Pasar al siguiente jugador
  const nextPlayer = () => {
    setShowWord(false);
    fadeAnim.setValue(0);

    if (current + 1 < players) {
      setCurrent(current + 1);
    } else {
      navigation.navigate('Game', { game });
    }
  };

  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: 'center' }}>
        {/* Jugador actual */}
        <View style={{
          backgroundColor: colors.card,
          padding: spacing.md,
          borderRadius: 16,
          marginBottom: spacing.lg,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 4,
          elevation: 4,
        }}>
          <Text
            style={{
              color: colors.textSecondary,
              ...typography.body,
              textAlign: 'center',
              opacity: 0.7,
            }}
          >
            {player.name}
          </Text>
        </View>

        {/* Contenido principal */}
        {!showWord ? (
          <>
            <Text
              style={{
                color: 'white',
                fontSize: 26,
                textAlign: 'center',
                marginBottom: 40,
              }}
            >
              Pasa el teléfono
            </Text>

            <TouchableOpacity
              onPress={revealWord}
              style={{
                backgroundColor: '#6366F1',
                padding: 18,
                borderRadius: 16,
              }}
            >
              <Text
                style={{
                  color: 'white',
                  fontSize: 18,
                  textAlign: 'center',
                  fontWeight: '600',
                }}
              >
                Ver palabra
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            {/* Palabra / impostor */}
            <Animated.View style={{ opacity: fadeAnim }}>
              <Text
                style={[
                  {
                    color: player.isImpostor ? '#EF4444' : 'white',
                    fontSize: 32,
                    textAlign: 'center',
                    marginVertical: 40,
                    fontWeight: '800',
                  },
                ]}
              >
                {player.isImpostor ? 'ERES EL IMPOSTOR' : player.word}
              </Text>
            </Animated.View>

            <ButtonPrimary
              title="Continuar"
              onPress={nextPlayer}
            />
          </>
        )}
      </View>
    </Screen>
  );
}
