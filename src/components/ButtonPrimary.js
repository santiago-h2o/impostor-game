import { Pressable, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring
} from 'react-native-reanimated';
import { colors } from '../theme/theme';

export default function ButtonPrimary({ title, onPress }) {
  const scale = useSharedValue(1);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPressIn={() => (scale.value = withSpring(0.95))}
      onPressOut={() => (scale.value = withSpring(1))}
      onPress={onPress}
    >
      <Animated.View
        style={[
          {
            backgroundColor: colors.primary,
            padding: 18,
            borderRadius: 16,
            marginTop: 15,
          },
          style,
        ]}
      >
        <Text
          style={{
            color: 'white',
            fontSize: 18,
            fontWeight: '600',
            textAlign: 'center',
          }}
        >
          {title}
        </Text>
      </Animated.View>
    </Pressable>
  );
}
