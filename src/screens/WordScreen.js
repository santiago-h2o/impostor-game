import { View, Text, TouchableOpacity } from 'react-native';
import { createGame } from '../../utils/gameLogic';
import { words } from '../../data/words';
import { useState } from 'react';

export default function WordScreen({ route, navigation }) {
  const { players } = route.params;
  const [game] = useState(createGame(players, words));
  const [current, setCurrent] = useState(0);
  const [showWord, setShowWord] = useState(false);

  const player = game[current];

  return (
    <View>
      <Text>Jugador {current + 1}</Text>

      {showWord ? (
        <Text>
          {player.isImpostor ? "Eres el IMPOSTOR" : player.word}
        </Text>
      ) : (
        <Text>Pasa el teléfono</Text>
      )}

      <TouchableOpacity onPress={() => setShowWord(!showWord)}>
        <Text>{showWord ? "Ocultar" : "Ver palabra"}</Text>
      </TouchableOpacity>

      {showWord && (
        <TouchableOpacity
          onPress={() => {
            setShowWord(false);
            if (current + 1 < players) setCurrent(current + 1);
            else navigation.navigate('Game', { game });
          }}
        >
          <Text>Siguiente</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
