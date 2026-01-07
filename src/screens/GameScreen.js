export default function GameScreen({ navigation }) {
  return (
    <View>
      <Text>Discusión</Text>
      <Text>Hablen y descubran al impostor</Text>

      <TouchableOpacity onPress={() => navigation.navigate('Result')}>
        <Text>Votar</Text>
      </TouchableOpacity>
    </View>
  );
}
