import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { colors } from '../theme/colors';
import { poems } from '../data/poems';
import { RootStackParamList, MainTabParamList } from '../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Search'>,
  NativeStackScreenProps<RootStackParamList>
>;

const TRENDING = ['Love', 'Sad', 'Attitude', 'Islamic', 'Motivational', 'Life', 'Friendship'];

export default function SearchScreen({ navigation }: Props) {
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState(['Love poetry', 'Sad poetry', 'Life poetry', 'Islamic poetry']);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return poems.filter(
      (p) => p.text.includes(query) || p.categoryLabel.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={colors.textDim} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search poetry..."
          placeholderTextColor={colors.textFaint}
          style={styles.input}
        />
        <Ionicons name="options-outline" size={18} color={colors.textDim} />
      </View>

      {query.trim().length === 0 ? (
        <FlatList
          contentContainerStyle={styles.body}
          data={[]}
          renderItem={null}
          ListHeaderComponent={
            <>
              <Text style={styles.sectionTitle}>Trending Searches</Text>
              <View style={styles.chipsWrap}>
                {TRENDING.map((t) => (
                  <Pressable key={t} style={styles.chip} onPress={() => setQuery(t)}>
                    <Text style={styles.chipText}>{t}</Text>
                  </Pressable>
                ))}
              </View>

              <View style={styles.recentHeader}>
                <Text style={styles.sectionTitle}>Recent Searches</Text>
                <Pressable onPress={() => setRecent([])}>
                  <Text style={styles.clearText}>Clear</Text>
                </Pressable>
              </View>
              {recent.map((r) => (
                <Pressable key={r} style={styles.recentRow} onPress={() => setQuery(r)}>
                  <Ionicons name="time-outline" size={16} color={colors.textDim} />
                  <Text style={styles.recentText}>{r}</Text>
                  <Pressable
                    hitSlop={10}
                    style={styles.recentClose}
                    onPress={() => setRecent((prev) => prev.filter((x) => x !== r))}
                  >
                    <Ionicons name="close" size={16} color={colors.textFaint} />
                  </Pressable>
                </Pressable>
              ))}
            </>
          }
        />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.body}
          ListEmptyComponent={<Text style={styles.emptyText}>No poems found.</Text>}
          renderItem={({ item }) => (
            <Pressable
              style={styles.resultCard}
              onPress={() => navigation.navigate('Detail', { poemId: item.id })}
            >
              <Text style={styles.resultText} numberOfLines={2}>
                {item.text}
              </Text>
              <Text style={styles.resultTag}>{item.categoryLabel}</Text>
            </Pressable>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    marginHorizontal: 20,
    marginTop: 12,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 15,
  },
  body: {
    padding: 20,
    paddingBottom: 100,
  },
  sectionTitle: {
    color: colors.textDim,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 12,
    marginTop: 8,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  chipText: {
    color: colors.text,
    fontSize: 13,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
  },
  clearText: {
    color: colors.purpleLight,
    fontSize: 12,
    fontWeight: '600',
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  recentText: {
    color: colors.text,
    fontSize: 14,
    flex: 1,
  },
  recentClose: {
    padding: 4,
  },
  resultCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  resultText: {
    color: colors.text,
    fontSize: 15,
    textAlign: 'right',
    writingDirection: 'rtl',
    lineHeight: 26,
  },
  resultTag: {
    color: colors.purpleLight,
    fontSize: 11,
    marginTop: 8,
  },
  emptyText: {
    color: colors.textDim,
    textAlign: 'center',
    marginTop: 40,
  },
});
