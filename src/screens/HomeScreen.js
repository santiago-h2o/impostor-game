import { Text, View } from 'react-native';
import ButtonPrimary from '../components/ButtonPrimary';
import { Screen } from '../components/Screen';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function HomeScreen({ navigation }) {
  return (
    <Screen>
      <Animated.View entering={FadeInDown.duration(600)}>
        <Text style={{
          color: 'white',
          fontSize: 40,
          fontWeight: '800',
          marginTop: 100,
        }}>
          EL IMPOSTOR
        </Text>

        <Text style={{
          color: '#94A3B8',
          fontSize: 16,
          marginTop: 10,
        }}>
          Encuentra al infiltrado
        </Text>

        <ButtonPrimary
          title="Jugar"
          onPress={() => navigation.navigate('Players')}
        />
      </Animated.View>
    </Screen>
  );
}
