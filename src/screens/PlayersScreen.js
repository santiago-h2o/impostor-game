import { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export default function PlayersScreen({ navigation }) {
  const [players, setPlayers] = useState(4);

  return (
    <View>
      <Text>Jugadores: {players}</Text>

      <TouchableOpacity onPress={() => setPlayers(players + 1)}>
        <Text>+</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setPlayers(players - 1)}>
        <Text>-</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate('Word', { players })}
      >
        <Text>Continuar</Text>
      </TouchableOpacity>
    </View>
  );
}
