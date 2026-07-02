import React from 'react';
import { Alert, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import MoonBackground from '../components/MoonBackground';
import { colors } from '../theme/colors';
import { poems } from '../data/poems';
import { useFavorites } from '../context/FavoritesContext';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function PoetryDetailScreen({ route, navigation }: Props) {
  const { poemId } = route.params;
  const poem = poems.find((p) => p.id === poemId) ?? poems[0];
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(poem.id);

  return (
    <MoonBackground>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.topBar}>
          <Pressable hitSlop={10} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </Pressable>
          <View style={styles.topRight}>
            <Pressable hitSlop={10} onPress={() => toggleFavorite(poem.id)} style={styles.topIcon}>
              <Ionicons name={fav ? 'heart' : 'heart-outline'} size={22} color={fav ? colors.red : colors.text} />
            </Pressable>
            <Pressable hitSlop={10}>
              <Ionicons name="ellipsis-vertical" size={22} color={colors.text} />
            </Pressable>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.poemText}>{poem.text}</Text>
          <View style={styles.divider} />
          <Text style={styles.author}>— {poem.author ?? 'Unknown'}</Text>
        </View>

        <View style={styles.actionsRow}>
          <Pressable
            style={styles.actionBtn}
            onPress={() => Clipboard.setStringAsync(poem.text)}
          >
            <Ionicons name="copy-outline" size={20} color={colors.text} />
            <Text style={styles.actionText}>Copy</Text>
          </Pressable>
          <Pressable
            style={styles.shareBtn}
            onPress={() => Share.share({ message: poem.text })}
          >
            <Ionicons name="paper-plane" size={20} color={colors.text} />
            <Text style={styles.actionText}>Share</Text>
          </Pressable>
          <Pressable
            style={styles.actionBtn}
            onPress={() => {
              toggleFavorite(poem.id);
              Alert.alert(fav ? 'Removed from favorites' : 'Saved to favorites');
            }}
          >
            <Ionicons name="bookmark-outline" size={20} color={colors.text} />
            <Text style={styles.actionText}>Save</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </MoonBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  topRight: {
    flexDirection: 'row',
  },
  topIcon: {
    marginRight: 16,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  poemText: {
    color: colors.text,
    fontSize: 22,
    lineHeight: 42,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  divider: {
    width: 60,
    height: 1,
    backgroundColor: colors.purpleLight,
    marginTop: 24,
    marginBottom: 14,
    opacity: 0.6,
  },
  author: {
    color: colors.textDim,
    fontSize: 14,
    fontStyle: 'italic',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingVertical: 14,
    borderRadius: 14,
  },
  shareBtn: {
    flex: 1.3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.purple,
    paddingVertical: 14,
    borderRadius: 14,
  },
  actionText: {
    color: colors.text,
    fontWeight: '600',
    fontSize: 14,
  },
});
