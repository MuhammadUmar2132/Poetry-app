import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

interface Row {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  type: 'switch' | 'nav';
  switchValue?: boolean;
  onToggle?: (v: boolean) => void;
}

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const rows: Row[] = [
    { icon: 'moon-outline', label: 'Dark Mode', type: 'switch', switchValue: darkMode, onToggle: setDarkMode },
    { icon: 'globe-outline', label: 'Language', value: 'English', type: 'nav' },
    { icon: 'text-outline', label: 'Font Style', value: 'Noto Nastaliq', type: 'nav' },
    {
      icon: 'notifications-outline',
      label: 'Notifications',
      type: 'switch',
      switchValue: notifications,
      onToggle: setNotifications,
    },
    { icon: 'star-outline', label: 'Rate Us', type: 'nav' },
    { icon: 'share-social-outline', label: 'Share App', type: 'nav' },
    { icon: 'document-text-outline', label: 'Privacy Policy', type: 'nav' },
    { icon: 'information-circle-outline', label: 'About Us', type: 'nav' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={26} color={colors.purpleLight} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.profileName}>Poetry Lover ❤️</Text>
            <Text style={styles.profileEmail}>poetrylover123@gmail.com</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textDim} />
        </View>

        <View style={styles.section}>
          {rows.map((row, i) => (
            <View
              key={row.label}
              style={[styles.row, i !== rows.length - 1 && styles.rowBorder]}
            >
              <View style={styles.rowLeft}>
                <Ionicons name={row.icon} size={19} color={colors.textDim} />
                <Text style={styles.rowLabel}>{row.label}</Text>
              </View>
              {row.type === 'switch' ? (
                <Switch
                  value={row.switchValue}
                  onValueChange={row.onToggle}
                  trackColor={{ false: colors.border, true: colors.purple }}
                  thumbColor="#fff"
                />
              ) : (
                <Pressable style={styles.rowRight}>
                  {row.value && <Text style={styles.rowValue}>{row.value}</Text>}
                  <Ionicons name="chevron-forward" size={16} color={colors.textFaint} />
                </Pressable>
              )}
            </View>
          ))}
        </View>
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
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  body: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 20,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.cardAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileName: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  profileEmail: {
    color: colors.textDim,
    fontSize: 12,
    marginTop: 2,
  },
  section: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowLabel: {
    color: colors.text,
    fontSize: 14,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rowValue: {
    color: colors.textDim,
    fontSize: 13,
  },
});
