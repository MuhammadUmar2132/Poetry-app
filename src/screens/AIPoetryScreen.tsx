import React, { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { colors } from '../theme/colors';

const TEMPLATES: Record<string, string> = {
  sad: 'وہ شخص کیا یاد تھا\nخدا کا دیا ہوا تحفہ تھا\nہم نے چاہا اسے اپنی زندگی سے\nاُس نے یہ دیا ہم کو دُکھ کا سفر مسافر ہوں',
  love: 'محبت ایک لفظ نہیں، احساس ہے\nجو دل سے دل تک بنا آواز کے پہنچتا ہے\nتمہاری یاد ہر سانس میں بستی ہے',
  default:
    'زندگی ایک سفر ہے، رکنا نہیں چاہیے\nہر مشکل کے بعد آسانی ہے، ڈرنا نہیں چاہیے\nخوابوں کو حقیقت میں بدلنے کا حوصلہ رکھو',
};

export default function AIPoetryScreen() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const generate = () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const key = Object.keys(TEMPLATES).find((k) => prompt.toLowerCase().includes(k));
      setResult(TEMPLATES[key ?? 'default']);
      setLoading(false);
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Ionicons name="add" size={22} color={colors.text} />
        <Text style={styles.title}>AI Poetry</Text>
        <Ionicons name="sparkles" size={20} color={colors.purpleLight} />
      </View>

      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Enter your mood or topic</Text>
        <TextInput
          value={prompt}
          onChangeText={(t) => t.length <= 100 && setPrompt(t)}
          placeholder="sad breakup..."
          placeholderTextColor={colors.textFaint}
          style={styles.input}
          multiline
        />
        <Text style={styles.counter}>{prompt.length}/100</Text>

        <Pressable style={styles.generateBtn} onPress={generate} disabled={loading}>
          {loading ? (
            <ActivityIndicator color={colors.text} />
          ) : (
            <>
              <Ionicons name="sparkles" size={16} color={colors.text} />
              <Text style={styles.generateText}>Generate Poetry</Text>
            </>
          )}
        </Pressable>

        {result && (
          <View style={styles.resultBlock}>
            <Text style={styles.resultLabel}>Generated Poetry</Text>
            <View style={styles.resultCard}>
              <Text style={styles.resultText}>{result}</Text>
              <View style={styles.resultActions}>
                <Pressable hitSlop={10} onPress={() => Clipboard.setStringAsync(result)}>
                  <Ionicons name="copy-outline" size={18} color={colors.textDim} />
                </Pressable>
                <Pressable hitSlop={10} style={styles.actionSpacing}>
                  <Ionicons name="share-social-outline" size={18} color={colors.textDim} />
                </Pressable>
                <Pressable hitSlop={10} style={styles.actionSpacing}>
                  <Ionicons name="bookmark-outline" size={18} color={colors.textDim} />
                </Pressable>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  body: {
    padding: 20,
    paddingBottom: 100,
  },
  label: {
    color: colors.textDim,
    fontSize: 13,
    marginBottom: 10,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    color: colors.text,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  counter: {
    color: colors.textFaint,
    fontSize: 11,
    textAlign: 'right',
    marginTop: 6,
  },
  generateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.purple,
    paddingVertical: 15,
    borderRadius: 14,
    marginTop: 18,
  },
  generateText: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 15,
  },
  resultBlock: {
    marginTop: 26,
  },
  resultLabel: {
    color: colors.textDim,
    fontSize: 13,
    marginBottom: 10,
  },
  resultCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  resultText: {
    color: colors.text,
    fontSize: 17,
    lineHeight: 30,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  resultActions: {
    flexDirection: 'row',
    marginTop: 14,
  },
  actionSpacing: {
    marginLeft: 18,
  },
});
