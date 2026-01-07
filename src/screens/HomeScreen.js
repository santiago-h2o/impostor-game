import { Text, View, ScrollView, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import ButtonPrimary from '../components/ButtonPrimary';
import { Screen } from '../components/Screen';
import { words } from '../../data/words';
import { colors, spacing, typography, shadows } from '../theme/theme';
import { useState } from 'react';

// Función helper para asignar emojis a categorías
const getCategoryEmoji = (category) => {
  const emojiMap = {
    'Animales': '🐾',
    'Deportes': '⚽',
    'Comida': '🍕',
    'Profesiones': '👨‍💼',
    'Países': '🌍',
    'Objetos': '📦',
    'Frutas': '🍎',
    'Colores': '🎨',
    'Bebidas': '🥤',
    'Películas': '🎬',
    'Música': '🎵',
    'Tecnología': '💻',
    'Ropa': '👕',
    'Vehículos': '🚗',
    'Naturaleza': '🌿',
  };
  return emojiMap[category] || '🏷️';
};

export default function HomeScreen({ navigation }) {
  const [selectedMode, setSelectedMode] = useState(null);
  const categories = Object.keys(words);

  const selectMode = (mode) => {
    setSelectedMode(mode);
  };

  const selectCategory = (category) => {
    navigation.navigate('Players', { mode: selectedMode, category });
  };

  // Vista de selección de categorías
  if (selectedMode === 'normal') {
    return (
      <Screen>
        <View style={styles.categoryContainer}>
          <View style={styles.headerCard}>
            <Text style={styles.categoryTitle}>Selecciona una Categoría</Text>
            <Text style={styles.categorySubtitle}>Modo Normal</Text>
          </View>

          <FlatList
            data={categories}
            keyExtractor={(item) => item}
            contentContainerStyle={styles.gridContainer}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => selectCategory(item)}
                style={styles.categoryCard}
                activeOpacity={0.7}
              >
                <Text style={styles.categoryEmoji}>{getCategoryEmoji(item)}</Text>
                <Text style={styles.categoryCardText}>{item}</Text>
              </TouchableOpacity>
            )}
          />

          <View style={styles.backButtonContainer}>
            <ButtonPrimary
              title="← Volver"
              onPress={() => setSelectedMode(null)}
            />
          </View>
        </View>
      </Screen>
    );
  }

  // Vista principal de selección de modo
  return (
    <Screen>
      <ScrollView 
        contentContainerStyle={styles.mainContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header con título del juego */}
        <View style={styles.titleContainer}>
          <View style={styles.titleCard}>
            <Text style={styles.gameTitle}>🎭 EL IMPOSTOR</Text>
            <View style={styles.divider} />
            <Text style={styles.gameSubtitle}>Encuentra al impostor entre los jugadores</Text>
          </View>
        </View>

        {/* Sección de modos de juego */}
        <View style={styles.modesSection}>
          <Text style={styles.sectionTitle}>Modos de Juego</Text>
          
          <TouchableOpacity 
            style={styles.modeCard}
            onPress={() => selectMode('normal')}
            activeOpacity={0.8}
          >
            <View style={styles.modeIconContainer}>
              <Text style={styles.modeIcon}>🎮</Text>
            </View>
            <View style={styles.modeContent}>
              <Text style={styles.modeTitle}>Modo Normal</Text>
              <Text style={styles.modeDescription}>
                Juego clásico con categorías y un impostor
              </Text>
            </View>
            <Text style={styles.modeArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.modeCard, styles.modeCardDisabled]}
            onPress={() => alert('Modo en desarrollo')}
            activeOpacity={0.8}
          >
            <View style={styles.modeIconContainer}>
              <Text style={styles.modeIcon}>👥</Text>
            </View>
            <View style={styles.modeContent}>
              <Text style={styles.modeTitle}>Juego con Roles</Text>
              <Text style={styles.modeDescription}>
                Roles especiales para más diversión
              </Text>
              <View style={styles.comingSoonBadge}>
                <Text style={styles.comingSoonText}>Próximamente</Text>
              </View>
            </View>
            <Text style={styles.modeArrow}>🔒</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.modeCard, styles.modeCardDisabled]}
            onPress={() => alert('Modo en desarrollo')}
            activeOpacity={0.8}
          >
            <View style={styles.modeIconContainer}>
              <Text style={styles.modeIcon}>🎲</Text>
            </View>
            <View style={styles.modeContent}>
              <Text style={styles.modeTitle}>Varias Palabras</Text>
              <Text style={styles.modeDescription}>
                Múltiples palabras por partida
              </Text>
              <View style={styles.comingSoonBadge}>
                <Text style={styles.comingSoonText}>Próximamente</Text>
              </View>
            </View>
            <Text style={styles.modeArrow}>🔒</Text>
          </TouchableOpacity>

                    <TouchableOpacity 
            style={[styles.modeCard, styles.modeCardDisabled]}
            onPress={() => alert('Modo en desarrollo')}
            activeOpacity={0.8}
          >
            <View style={styles.modeIconContainer}>
              <Text style={styles.modeIcon}>🔌</Text>
            </View>
            <View style={styles.modeContent}>
              <Text style={styles.modeTitle}>Partida LAN</Text>
              <Text style={styles.modeDescription}>
                Juega con amigos en red local
              </Text>
              <View style={styles.comingSoonBadge}>
                <Text style={styles.comingSoonText}>Próximamente</Text>
              </View>
            </View>
            <Text style={styles.modeArrow}>🔒</Text>
          </TouchableOpacity>
        </View>

        {/* Footer info */}
        <View style={styles.footerInfo}>
          <Text style={styles.footerText}>
            💡 Tip: Reúne a tus amigos y descubre quién es el impostor
          </Text>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  // Estilos para vista principal
  mainContainer: {
    flexGrow: 1,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  titleContainer: {
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  titleCard: {
    backgroundColor: colors.surface,
    padding: spacing.xl,
    borderRadius: 24,
    width: '100%',
    alignItems: 'center',
    ...shadows.medium,
    borderWidth: 1,
    borderColor: colors.primary + '30',
  },
  gameTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.secondary,
    textAlign: 'center',
    letterSpacing: 1,
  },
  divider: {
    width: 60,
    height: 4,
    backgroundColor: colors.accent,
    borderRadius: 2,
    marginVertical: spacing.md,
  },
  gameSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  modesSection: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
    marginLeft: spacing.xs,
  },
  modeCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    ...shadows.light,
    borderWidth: 2,
    borderColor: colors.primary + '40',
  },
  modeCardDisabled: {
    opacity: 0.6,
    borderColor: colors.textSecondary + '30',
  },
  modeIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  modeIcon: {
    fontSize: 28,
  },
  modeContent: {
    flex: 1,
  },
  modeTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  modeDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  modeArrow: {
    fontSize: 24,
    color: colors.primary,
    marginLeft: spacing.sm,
  },
  comingSoonBadge: {
    backgroundColor: colors.accent + '30',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  comingSoonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.accent,
  },
  footerInfo: {
    marginTop: spacing.xl,
    padding: spacing.md,
    backgroundColor: colors.primary + '15',
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary,
  },
  footerText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },

  // Estilos para vista de categorías
  categoryContainer: {
    flex: 1,
    padding: spacing.md,
  },
  headerCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.lg,
    alignItems: 'center',
    ...shadows.medium,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
  },
  categorySubtitle: {
    fontSize: 16,
    color: colors.secondary,
    marginTop: spacing.xs,
  },
  gridContainer: {
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.xs,
  },
  categoryCard: {
    backgroundColor: colors.primary + '25',
    borderRadius: 20,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    margin: spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    ...shadows.light,
    borderWidth: 2,
    borderColor: colors.primary + '60',
  },
  categoryEmoji: {
    fontSize: 20,
  },
  categoryCardText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  backButtonContainer: {
    marginTop: spacing.md,
  },
});