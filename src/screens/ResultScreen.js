import { View, Text } from 'react-native';
import { Screen } from '../components/Screen';
import ButtonPrimary from '../components/ButtonPrimary';

export default function ResultScreen({ route, navigation }) {
  const { game } = route.params;
  const impostor = game.find(player => player.isImpostor);

  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{
          color: 'white',
          fontSize: 36,
          fontWeight: '800',
          marginBottom: 20,
          textAlign: 'center',
        }}>
          ¡Resultado!
        </Text>
        <Text style={{
          color: '#EF4444',
          fontSize: 28,
          fontWeight: '600',
          textAlign: 'center',
          marginBottom: 40,
        }}>
          El impostor era: {impostor.name}
        </Text>
        <Text style={{
          color: '#94A3B8',
          fontSize: 16,
          textAlign: 'center',
          marginBottom: 40,
        }}>
          Gracias por jugar
        </Text>
        <ButtonPrimary
          title="Volver a Jugar"
          onPress={() => navigation.navigate('Home')}
        />
      </View>
    </Screen>
  );
}
