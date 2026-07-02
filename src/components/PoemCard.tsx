import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { colors } from '../theme/colors';
import { Poem } from '../data/poems';
import { useFavorites } from '../context/FavoritesContext';

export default function PoemCard({
  poem,
  onPress,
}: {
  poem: Poem;
  onPress: () => void;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(poem.id);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {poem.featured && (
        <View style={styles.featuredRow}>
          <Ionicons name="flame" size={14} color={colors.gold} />
          <Text style={styles.featuredText}>Today's Poetry</Text>
        </View>
      )}
      <View style={styles.headerRow}>
        <Text style={styles.poemText} numberOfLines={4}>
          {poem.text}
        </Text>
        <Pressable hitSlop={10} onPress={() => toggleFavorite(poem.id)}>
          <Ionicons
            name={fav ? 'heart' : 'heart-outline'}
            size={20}
            color={fav ? colors.red : colors.textDim}
          />
        </Pressable>
      </View>
      <View style={styles.footerRow}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{poem.categoryLabel}</Text>
        </View>
        <View style={styles.actions}>
          <Pressable hitSlop={10} onPress={() => toggleFavorite(poem.id)}>
            <Ionicons
              name={fav ? 'heart' : 'heart-outline'}
              size={17}
              color={fav ? colors.red : colors.textDim}
            />
          </Pressable>
          <Pressable hitSlop={10} style={styles.actionSpacing}>
            <Ionicons name="share-social-outline" size={17} color={colors.textDim} />
          </Pressable>
          <Pressable
            hitSlop={10}
            style={styles.actionSpacing}
            onPress={() => Clipboard.setStringAsync(poem.text)}
          >
            <Ionicons name="copy-outline" size={17} color={colors.textDim} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  featuredRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  featuredText: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '600',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  poemText: {
    flex: 1,
    color: colors.text,
    fontSize: 17,
    lineHeight: 30,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  tag: {
    backgroundColor: colors.cardAlt,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  tagText: {
    color: colors.purpleLight,
    fontSize: 11,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionSpacing: {
    marginLeft: 16,
  },
});
