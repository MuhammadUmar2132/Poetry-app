import React, { useMemo } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, {
  Circle,
  Defs,
  RadialGradient,
  Rect,
  Stop,
  Path,
  Line,
} from 'react-native-svg';

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

export default function MoonBackground({ children }: { children?: React.ReactNode }) {
  const { width, height } = useWindowDimensions();
  const rand = useMemo(() => seededRandom(42), []);

  const stars = useMemo(
    () =>
      Array.from({ length: 60 }).map((_, i) => ({
        key: i,
        x: rand() * width,
        y: rand() * height * 0.55,
        r: rand() * 1.2 + 0.3,
        o: rand() * 0.7 + 0.3,
      })),
    [width, height, rand]
  );

  const moonCx = width * 0.5;
  const moonCy = height * 0.22;
  const moonR = width * 0.16;
  const horizonY = height * 0.58;

  return (
    <View style={StyleSheet.absoluteFill}>
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="sky" cx="50%" cy="20%" r="90%">
            <Stop offset="0%" stopColor="#3a2a5c" />
            <Stop offset="45%" stopColor="#1c1230" />
            <Stop offset="100%" stopColor="#0a0714" />
          </RadialGradient>
          <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#f3e9ff" stopOpacity="0.9" />
            <Stop offset="35%" stopColor="#c9a8ff" stopOpacity="0.35" />
            <Stop offset="100%" stopColor="#c9a8ff" stopOpacity="0" />
          </RadialGradient>
          <RadialGradient id="moonBody" cx="35%" cy="35%" r="70%">
            <Stop offset="0%" stopColor="#fffdf7" />
            <Stop offset="100%" stopColor="#e7d9ff" />
          </RadialGradient>
          <RadialGradient id="water" cx="50%" cy="0%" r="100%">
            <Stop offset="0%" stopColor="#2a1f45" />
            <Stop offset="100%" stopColor="#08050d" />
          </RadialGradient>
          <RadialGradient id="reflection" cx="50%" cy="0%" r="80%">
            <Stop offset="0%" stopColor="#d9c4ff" stopOpacity="0.55" />
            <Stop offset="100%" stopColor="#d9c4ff" stopOpacity="0" />
          </RadialGradient>
        </Defs>

        <Rect x={0} y={0} width={width} height={height} fill="url(#sky)" />

        {stars.map((s) => (
          <Circle key={s.key} cx={s.x} cy={s.y} r={s.r} fill="#ffffff" opacity={s.o} />
        ))}

        <Circle cx={moonCx} cy={moonCy} r={moonR * 2.2} fill="url(#glow)" />
        <Circle cx={moonCx} cy={moonCy} r={moonR} fill="url(#moonBody)" />

        <Rect x={0} y={horizonY} width={width} height={height - horizonY} fill="url(#water)" />
        <Rect
          x={moonCx - moonR * 0.8}
          y={horizonY}
          width={moonR * 1.6}
          height={height - horizonY}
          fill="url(#reflection)"
        />

        {Array.from({ length: 8 }).map((_, i) => {
          const y = horizonY + 14 + i * 16;
          const w = 60 - i * 4;
          return (
            <Line
              key={i}
              x1={moonCx - w / 2}
              y1={y}
              x2={moonCx + w / 2}
              y2={y}
              stroke="#e7d9ff"
              strokeOpacity={0.25 - i * 0.02}
              strokeWidth={1.5}
            />
          );
        })}

        <Path
          d={`M0 ${horizonY + 30} Q ${width * 0.15} ${horizonY} ${width * 0.3} ${horizonY + 20} T ${width * 0.6} ${horizonY + 10} T ${width} ${horizonY + 25} L ${width} ${height} L 0 ${height} Z`}
          fill="#050309"
        />
      </Svg>
      {children}
    </View>
  );
}
