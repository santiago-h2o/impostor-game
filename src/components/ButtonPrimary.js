import { Pressable, Text, View } from 'react-native';
import { colors, typography } from '../theme/theme';

export default function ButtonPrimary({ title, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
    >
      <View
        style={[
          {
            backgroundColor: colors.primary,
            padding: 18,
            borderRadius: 16,
            marginTop: 15,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 4,
            elevation: 4,
          },
          style,
        ]}
      >
        <Text
          style={{
            color: 'white',
            ...typography.button,
            textAlign: 'center',
          }}
        >
          {title}
        </Text>
      </View>
    </Pressable>
  );
}
