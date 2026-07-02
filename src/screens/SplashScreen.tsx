import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import MoonBackground from '../components/MoonBackground';
import { colors } from '../theme/colors';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export default function SplashScreen({ navigation }: Props) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 1400,
      useNativeDriver: false,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace('Main');
    }, 1600);
    return () => clearTimeout(timer);
  }, [navigation, progress]);

  const barWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <MoonBackground>
      <View style={styles.container}>
        <Ionicons name="leaf" size={90} color={colors.purpleLight} style={styles.icon} />
        <Text style={styles.title}>Daily</Text>
        <Text style={styles.titleAccent}>Poetry</Text>
        <View style={styles.heartRow}>
          <Ionicons name="heart" size={18} color={colors.purple} />
        </View>
        <Text style={styles.subtitle}>Feel Every Word</Text>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: barWidth }]} />
        </View>
      </View>
    </MoonBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  icon: {
    marginBottom: 18,
  },
  title: {
    color: colors.text,
    fontSize: 40,
    fontStyle: 'italic',
    fontWeight: '300',
  },
  titleAccent: {
    color: colors.purpleLight,
    fontSize: 40,
    fontStyle: 'italic',
    fontWeight: '600',
    marginTop: -8,
  },
  heartRow: {
    marginTop: 12,
  },
  subtitle: {
    color: colors.textDim,
    fontSize: 14,
    marginTop: 10,
    letterSpacing: 1,
  },
  progressTrack: {
    width: '70%',
    height: 3,
    backgroundColor: colors.border,
    borderRadius: 2,
    marginTop: 60,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.purple,
    borderRadius: 2,
  },
});
