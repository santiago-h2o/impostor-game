// HomeScreen.js
import { View, Text, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View>
      <Text>EL IMPOSTOR</Text>

      <TouchableOpacity onPress={() => navigation.navigate('Players')}>
        <Text>Jugar</Text>
      </TouchableOpacity>
    </View>
  );
}
