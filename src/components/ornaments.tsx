import { View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, {
  Circle,
  G,
  Line,
  Path,
  Rect,
  type NumberProp,
} from 'react-native-svg';

import { colors } from '@/theme';

type OrnamentProps = {
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
};

export function FleurDeLis({ size = 20, color = colors.gold, style }: OrnamentProps) {
  return (
    <Svg width={size} height={size * 1.4} viewBox="0 0 40 56" style={style}>
      <Path
        d="M20 3c-2.8 5-4.2 9-4.2 12.5 0 3.6 1.8 6.6 4.2 8.9 2.4-2.3 4.2-5.3 4.2-8.9C24.2 12 22.8 8 20 3Z"
        fill={color}
      />
      <Path
        d="M18.4 25.4C13.2 24.8 9 21.3 7.4 15.6c-2.6 3-3.7 7-2.2 10.6 1.7 4.2 6.5 5.6 11.2 3.2l2-4Z"
        fill={color}
      />
      <Path
        d="M21.6 25.4c5.2-.6 9.4-4.1 11-9.8 2.6 3 3.7 7 2.2 10.6-1.7 4.2-6.5 5.6-11.2 3.2l-2-4Z"
        fill={color}
      />
      <Rect x="13" y="30.5" width="14" height="3.4" rx="1.7" fill={color} />
      <Rect x="18.3" y="33.6" width="3.4" height="13.2" rx="1.7" fill={color} />
      <Path
        d="M20 49.5c-3.1 0-5.7-1.9-6.7-4.9 2.8.4 5.3 2 6.7 4.9Zm0 0c3.1 0 5.7-1.9 6.7-4.9-2.8.4-5.3 2-6.7 4.9Z"
        fill={color}
      />
    </Svg>
  );
}

export function GoldDivider({
  color = colors.gold,
  style,
  width,
}: OrnamentProps & { width?: number }) {
  return (
    <View
      style={[
        {
          width: width ?? '100%',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
        },
        style,
      ]}
    >
      <View style={{ flex: 1, height: 1, backgroundColor: color, opacity: 0.55 }} />
      <FleurDeLis size={14} color={color} />
      <View style={{ flex: 1, height: 1, backgroundColor: color, opacity: 0.55 }} />
    </View>
  );
}

export function Halo({
  size = 420,
  color = colors.gold,
  opacity = 0.16,
  style,
}: OrnamentProps & { opacity?: number }) {
  const rays = Array.from({ length: 36 }, (_, index) => {
    const angle = (index / 36) * Math.PI * 2;
    const inner = 145;
    const outer = index % 2 === 0 ? 178 : 166;
    return {
      x1: 200 + Math.cos(angle) * inner,
      y1: 200 + Math.sin(angle) * inner,
      x2: 200 + Math.cos(angle) * outer,
      y2: 200 + Math.sin(angle) * outer,
    };
  });

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 400 400"
      style={[{ opacity }, style]}
      pointerEvents="none"
    >
      <Circle cx="200" cy="200" r="132" stroke={color} strokeWidth="1.2" fill="none" />
      <Circle cx="200" cy="200" r="124" stroke={color} strokeWidth="0.6" fill="none" />
      {rays.map((ray, index) => (
        <Line
          key={index}
          x1={ray.x1}
          y1={ray.y1}
          x2={ray.x2}
          y2={ray.y2}
          stroke={color}
          strokeWidth={index % 3 === 0 ? 1.2 : 0.7}
        />
      ))}
    </Svg>
  );
}

export function Lily({ size = 80, color = colors.parchment, style }: OrnamentProps) {
  return (
    <Svg
      width={size}
      height={size * 1.45}
      viewBox="0 0 120 174"
      style={style}
      pointerEvents="none"
    >
      <Path
        d="M60 165c-1.8-25-2.2-48 0-72"
        fill="none"
        stroke={colors.emeraldSoft}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Path
        d="M59 137c-17-2-28-15-30-31 17 2 28 14 30 31Z"
        fill={colors.emerald}
        stroke={colors.gold}
        strokeWidth="1"
      />
      <Path
        d="M61 123c17-3 28-16 29-32-17 3-27 15-29 32Z"
        fill={colors.emerald}
        stroke={colors.gold}
        strokeWidth="1"
      />
      <Path
        d="M60 97C48 80 46 55 60 28c14 27 12 52 0 69Z"
        fill={color}
        stroke={colors.gold}
        strokeWidth="1.4"
      />
      <Path
        d="M57 97C41 89 28 70 31 47c17 7 26 26 26 50Z"
        fill={color}
        stroke={colors.gold}
        strokeWidth="1.2"
      />
      <Path
        d="M63 97c16-8 29-27 26-50-17 7-26 26-26 50Z"
        fill={color}
        stroke={colors.gold}
        strokeWidth="1.2"
      />
      <Path
        d="M45 73c7 8 12 16 15 24M75 73c-7 8-12 16-15 24"
        stroke={colors.gold}
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />
      {[0, 1, 2, 3, 4].map((index) => {
        const x = 48 + index * 6;
        return (
          <G key={index}>
            <Line
              x1="60"
              y1="86"
              x2={x}
              y2={61 + Math.abs(2 - index) * 3}
              stroke={colors.goldDeep}
              strokeWidth="1"
            />
            <Circle cx={x} cy={61 + Math.abs(2 - index) * 3} r="2.2" fill={colors.gold} />
          </G>
        );
      })}
    </Svg>
  );
}

export function CornerOrnament({
  position,
  size = 76,
  color = colors.gold,
  opacity = 0.28,
}: {
  position: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';
  size?: number;
  color?: string;
  opacity?: number;
}) {
  const rotation =
    position === 'topLeft'
      ? '0deg'
      : position === 'topRight'
        ? '90deg'
        : position === 'bottomRight'
          ? '180deg'
          : '270deg';

  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: position.startsWith('top') ? 6 : undefined,
        bottom: position.startsWith('bottom') ? 6 : undefined,
        left: position.endsWith('Left') ? 6 : undefined,
        right: position.endsWith('Right') ? 6 : undefined,
        transform: [{ rotate: rotation }],
        opacity,
      }}
    >
      <Svg width={size} height={size} viewBox="0 0 80 80">
        <Path
          d="M3 77V13C3 7.5 7.5 3 13 3h64"
          stroke={color}
          strokeWidth="1.4"
          fill="none"
        />
        <Path
          d="M9 74V17c0-4.4 3.6-8 8-8h57"
          stroke={color}
          strokeWidth="0.7"
          fill="none"
          opacity="0.75"
        />
        <Path
          d="M3 13C3 7.5 7.5 3 13 3s10 4.5 10 10-4.5 10-10 10"
          stroke={color}
          strokeWidth="1.1"
          fill="none"
        />
        <Path
          d="M23 3h9M3 23v9"
          stroke={color}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <Path
          d="M13 24c0-6 4-10 10-10-1 6-4 9-10 10Z"
          fill={color}
          opacity="0.45"
        />
        <Path
          d="M24 13c6 0 10 4 10 10-6-1-9-4-10-10Z"
          fill={color}
          opacity="0.3"
        />
      </Svg>
    </View>
  );
}

export function CardCorners({ color = colors.gold }: { color?: string }) {
  const corner = (position: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight') => {
    const rotation =
      position === 'topLeft'
        ? '0deg'
        : position === 'topRight'
          ? '90deg'
          : position === 'bottomRight'
            ? '180deg'
            : '270deg';
    return (
      <View
        key={position}
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: position.startsWith('top') ? 7 : undefined,
          bottom: position.startsWith('bottom') ? 7 : undefined,
          left: position.endsWith('Left') ? 7 : undefined,
          right: position.endsWith('Right') ? 7 : undefined,
          transform: [{ rotate: rotation }],
        }}
      >
        <Svg width={22} height={22} viewBox="0 0 24 24">
          <Path
            d="M2 22V8c0-3.3 2.7-6 6-6h14"
            stroke={color}
            strokeWidth="1"
            fill="none"
            opacity="0.55"
          />
          <Circle cx="5" cy="5" r="1.4" fill={color} opacity="0.65" />
        </Svg>
      </View>
    );
  };
  return (
    <>
      {corner('topLeft')}
      {corner('topRight')}
      {corner('bottomLeft')}
      {corner('bottomRight')}
    </>
  );
}

export function OrnamentalLine({
  color = colors.gold,
  height = 1,
}: {
  color?: string;
  height?: number;
}) {
  return (
    <View
      style={{
        height,
        width: 44,
        backgroundColor: color,
        opacity: 0.6,
        borderRadius: height,
      }}
    />
  );
}

export function Dot({ color = colors.gold, size = 3 }: { color?: string; size?: NumberProp }) {
  return (
    <View
      style={{
        width: Number(size),
        height: Number(size),
        borderRadius: Number(size) / 2,
        backgroundColor: color,
      }}
    />
  );
}
