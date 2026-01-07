import { Text, View } from 'react-native';
import ButtonPrimary from '../components/ButtonPrimary';
import { Screen } from '../components/Screen';
import { useState } from 'react';
import Animated, { ZoomIn } from 'react-native-reanimated';

export default function PlayersScreen({ navigation }) {
  const [players, setPlayers] = useState(4);

  return (
    <Screen>
      <Animated.View entering={ZoomIn.duration(400)}>
        <Text style={{ color: 'white', fontSize: 28 }}>
          Jugadores
        </Text>

        <Text style={{
          fontSize: 60,
          color: 'white',
          textAlign: 'center',
          marginVertical: 30,
        }}>
          {players}
        </Text>

        <ButtonPrimary title="+" onPress={() => setPlayers(players + 1)} />
        <ButtonPrimary title="-" onPress={() => setPlayers(players - 1)} />
        <ButtonPrimary
          title="Continuar"
          onPress={() => navigation.navigate('Word', { players })}
        />
      </Animated.View>
    </Screen>
  );
}
