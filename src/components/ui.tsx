import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image as ExpoImage } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import type { ComponentProps, ReactNode } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';

import {
  CardCorners,
  CornerOrnament,
  FleurDeLis,
  GoldDivider,
  Halo,
  Lily,
} from '@/components/ornaments';
import {
  colors,
  fonts,
  gradients,
  layout,
  shadows,
  textStyles,
} from '@/theme';

export type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];
type ExpoImageSource = ComponentProps<typeof ExpoImage>['source'];

export function tapFeedback() {
  if (Platform.OS === 'web') return;
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
}

export function successFeedback() {
  if (Platform.OS === 'web') return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(
    () => undefined,
  );
}

export function ScreenBackground() {
  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]} pointerEvents="none">
      <LinearGradient
        colors={gradients.forest}
        locations={[0, 0.46, 1]}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={{
          position: 'absolute',
          top: -190,
          right: -180,
          width: 520,
          height: 520,
          borderRadius: 260,
          backgroundColor: 'rgba(201, 164, 92, 0.055)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: -230,
          left: -220,
          width: 560,
          height: 560,
          borderRadius: 280,
          backgroundColor: 'rgba(31, 91, 61, 0.24)',
        }}
      />
      <Halo
        size={520}
        opacity={0.11}
        style={{ position: 'absolute', top: -190, alignSelf: 'center' }}
      />
      <CornerOrnament position="topLeft" opacity={0.22} size={68} />
      <CornerOrnament position="topRight" opacity={0.22} size={68} />
      <CornerOrnament position="bottomLeft" opacity={0.16} size={62} />
      <CornerOrnament position="bottomRight" opacity={0.16} size={62} />
    </View>
  );
}

export function ParchmentCard({
  children,
  style,
  noPadding = false,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  noPadding?: boolean;
}) {
  return (
    <View style={[styles.parchment, style, !noPadding && styles.parchmentPadding]}>
      <View style={styles.parchmentBackground} pointerEvents="none">
        <LinearGradient
          colors={gradients.ivory}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.innerHairline} />
        <CardCorners />
      </View>
      {children}
    </View>
  );
}

export function GoldButton({
  label,
  onPress,
  icon,
  variant = 'primary',
  full = true,
  disabled = false,
  small = false,
  style,
}: {
  label: string;
  onPress: () => void;
  icon?: IconName;
  variant?: 'primary' | 'secondary' | 'dark';
  full?: boolean;
  disabled?: boolean;
  small?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const isPrimary = variant === 'primary';
  const isDark = variant === 'dark';
  const contentColor = isPrimary ? colors.forest : isDark ? colors.goldLight : colors.ink;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={() => {
        if (disabled) return;
        tapFeedback();
        onPress();
      }}
      style={({ pressed }) => [
        styles.button,
        full && { alignSelf: 'stretch' },
        small && styles.buttonSmall,
        !isPrimary && !isDark && styles.buttonOutline,
        isDark && styles.buttonDark,
        { opacity: disabled ? 0.45 : pressed ? 0.88 : 1 },
        pressed && !disabled && { transform: [{ scale: 0.988 }] },
        style,
      ]}
    >
      {isPrimary ? (
        <LinearGradient
          colors={gradients.gold}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      ) : null}
      <View style={styles.buttonContent}>
        {icon ? <MaterialCommunityIcons name={icon} size={small ? 17 : 19} color={contentColor} /> : null}
        <Text
          style={[
            textStyles.button,
            { color: contentColor, fontSize: small ? 11.5 : 12.5 },
            { flexShrink: 1, textAlign: 'center' },
          ]}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

export function BackButton({ dark = false }: { dark?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Voltar"
      hitSlop={12}
      onPress={() => {
        tapFeedback();
        if (router.canGoBack()) router.back();
        else router.replace('/');
      }}
      style={({ pressed }) => [
        styles.backButton,
        dark && styles.backButtonDark,
        { opacity: pressed ? 0.65 : 1 },
      ]}
    >
      <MaterialCommunityIcons
        name="chevron-left"
        size={23}
        color={dark ? colors.forest : colors.goldLight}
      />
    </Pressable>
  );
}

export function Screen({
  eyebrow,
  title,
  subtitle,
  children,
  back = true,
  right,
  noFooter = false,
  contentStyle,
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  back?: boolean;
  right?: ReactNode;
  noFooter?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
}) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <ScreenBackground />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 46 },
          contentStyle,
        ]}
      >
        <View style={styles.contentColumn}>
          <View style={styles.topBar}>
            {back ? <BackButton /> : <BrandMark />}
            <View style={{ flex: 1 }} />
            {right}
          </View>

          {title ? (
            <View style={styles.screenHeader}>
              {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
              <Text style={styles.screenTitle}>{title}</Text>
              {subtitle ? <Text style={styles.screenSubtitle}>{subtitle}</Text> : null}
              <GoldDivider width={150} style={{ marginTop: 16 }} />
            </View>
          ) : null}

          <View style={styles.body}>{children}</View>

          {!noFooter ? (
            <View style={styles.footer}>
              <GoldDivider width={180} />
              <Lily size={44} style={{ marginTop: 8, marginBottom: 2 }} />
              <Text style={styles.footerPrayer}>São José, rogai por nós.</Text>
              <Pressable
                accessibilityRole="link"
                onPress={() => router.push('/fontes')}
                hitSlop={10}
                style={{ marginTop: 10 }}
              >
                <Text style={styles.footerLink}>Fontes, créditos e privacidade</Text>
              </Pressable>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

export function BrandMark() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <FleurDeLis size={16} />
      <Text
        style={{
          fontFamily: fonts.displayRegular,
          fontSize: 10,
          letterSpacing: 1.9,
          color: colors.goldLight,
          textTransform: 'uppercase',
        }}
      >
        Consagração a São José
      </Text>
    </View>
  );
}

export function SectionTitle({
  title,
  eyebrow,
  tone = 'light',
  align = 'left',
  divider = true,
}: {
  title: string;
  eyebrow?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  divider?: boolean;
}) {
  const isDark = tone === 'dark';
  return (
    <View style={{ gap: 5, alignItems: align === 'center' ? 'center' : 'flex-start' }}>
      {eyebrow ? (
        <Text
          style={[
            textStyles.eyebrow,
            { color: isDark ? colors.gold : colors.goldDeep, fontSize: 10 },
          ]}
        >
          {eyebrow}
        </Text>
      ) : null}
      <Text
        style={[
          textStyles.sectionTitle,
          { color: isDark ? colors.goldPale : colors.ink },
          align === 'center' && { textAlign: 'center' },
        ]}
      >
        {title}
      </Text>
      {divider ? (
        <GoldDivider
          width={116}
          style={{
            marginTop: 4,
            alignSelf: align === 'center' ? 'center' : 'flex-start',
          }}
        />
      ) : null}
    </View>
  );
}

export function MenuCard({
  title,
  subtitle,
  icon,
  onPress,
  badge,
  special = false,
}: {
  title: string;
  subtitle: string;
  icon: IconName;
  onPress: () => void;
  badge?: string;
  special?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${subtitle}`}
      onPress={() => {
        tapFeedback();
        onPress();
      }}
      style={({ pressed }) => [{ opacity: pressed ? 0.78 : 1 }]}
    >
      <ParchmentCard noPadding style={styles.menuCard}>
        <View style={styles.menuRow}>
          <View style={[styles.medallion, special && styles.medallionSpecial]}>
            <MaterialCommunityIcons
              name={icon}
              size={23}
              color={special ? colors.forest : colors.goldDeep}
            />
          </View>
          <View style={{ flex: 1, gap: 1 }}>
            <Text style={styles.menuTitle}>{title}</Text>
            <Text style={styles.menuSubtitle} numberOfLines={2}>
              {subtitle}
            </Text>
            {badge ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            ) : null}
          </View>
          <MaterialCommunityIcons
            name="chevron-right"
            size={23}
            color={colors.goldDeep}
            style={{ opacity: 0.75 }}
          />
        </View>
      </ParchmentCard>
    </Pressable>
  );
}

export function Pill({
  children,
  tone = 'gold',
}: {
  children: ReactNode;
  tone?: 'gold' | 'dark' | 'green';
}) {
  const map = {
    gold: { bg: 'rgba(201,164,92,0.16)', border: colors.goldMuted, text: colors.goldDeep },
    dark: { bg: 'rgba(8,28,18,0.42)', border: 'rgba(238,215,158,0.35)', text: colors.goldLight },
    green: { bg: 'rgba(28,74,51,0.10)', border: 'rgba(28,74,51,0.22)', text: colors.emerald },
  } as const;
  const current = map[tone];
  return (
    <View
      style={{
        alignSelf: 'flex-start',
        borderRadius: 999,
        borderWidth: 1,
        borderColor: current.border,
        backgroundColor: current.bg,
        paddingHorizontal: 10,
        paddingVertical: 4,
      }}
    >
      <Text
        style={{
          fontFamily: fonts.display,
          fontSize: 9,
          lineHeight: 14,
          letterSpacing: 1.1,
          textTransform: 'uppercase',
          color: current.text,
        }}
      >
        {children}
      </Text>
    </View>
  );
}

export function ProgressRing({
  progress,
  size = 92,
  strokeWidth = 7,
  tone = 'dark',
}: {
  progress: number;
  size?: number;
  strokeWidth?: number;
  tone?: 'dark' | 'light';
}) {
  const clamped = Math.max(0, Math.min(1, progress));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference * clamped;
  const track = tone === 'dark' ? 'rgba(238,215,158,0.18)' : 'rgba(36,58,43,0.16)';
  const fill = tone === 'dark' ? colors.goldLight : colors.goldDeep;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ transform: [{ rotate: '-90deg' }] }}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={track}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={fill}
          strokeWidth={strokeWidth}
          strokeDasharray={`${dash} ${circumference}`}
          strokeLinecap="round"
          fill="none"
        />
      </Svg>
      <View style={StyleSheet.absoluteFill}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text
            style={{
              fontFamily: fonts.displayBold,
              fontSize: size * 0.27,
              color: tone === 'dark' ? colors.goldPale : colors.ink,
              lineHeight: size * 0.31,
            }}
          >
            {Math.round(clamped * 100)}%
          </Text>
          <Text
            style={{
              fontFamily: fonts.display,
              fontSize: 8,
              letterSpacing: 1.1,
              color: tone === 'dark' ? colors.gold : colors.inkSoft,
              textTransform: 'uppercase',
            }}
          >
            Caminhada
          </Text>
        </View>
      </View>
    </View>
  );
}

export function ProgressBar({
  progress,
  tone = 'dark',
}: {
  progress: number;
  tone?: 'dark' | 'light';
}) {
  const clamped = Math.max(0, Math.min(1, progress));
  return (
    <View
      style={{
        height: 7,
        borderRadius: 99,
        backgroundColor: tone === 'dark' ? 'rgba(238,215,158,0.18)' : 'rgba(36,58,43,0.12)',
        overflow: 'hidden',
      }}
    >
      <LinearGradient
        colors={gradients.goldSoft}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ width: `${clamped * 100}%`, height: '100%', borderRadius: 99 }}
      />
    </View>
  );
}

export function ArtFrame({
  source,
  width,
  height = 320,
  arch = false,
  caption,
  style,
}: {
  source: ExpoImageSource;
  width?: number;
  height?: number;
  arch?: boolean;
  caption?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const bottomRadius = layout.radius;
  const archRadius = arch ? 170 : bottomRadius;
  return (
    <View
      style={[
        styles.artFrame,
        {
          width,
          height,
          borderRadius: bottomRadius,
          borderTopLeftRadius: archRadius,
          borderTopRightRadius: archRadius,
          borderBottomLeftRadius: bottomRadius,
          borderBottomRightRadius: bottomRadius,
        },
        style,
      ]}
    >
      <View
        style={[
          styles.artInner,
          {
            borderTopLeftRadius: arch ? 160 : 8,
            borderTopRightRadius: arch ? 160 : 8,
            borderBottomLeftRadius: 10,
            borderBottomRightRadius: 10,
          },
        ]}
      >
        <ExpoImage
          source={source}
          style={{ flex: 1, backgroundColor: colors.forestDeep }}
          contentFit="cover"
          contentPosition="center"
          transition={300}
        />
        <LinearGradient
          colors={['transparent', 'rgba(4, 17, 10, 0.82)']}
          locations={[0.52, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.artGoldTint} pointerEvents="none" />
        {caption ? (
          <View style={styles.artCaption}>
            <Text style={styles.artCaptionText} numberOfLines={2}>
              {caption}
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

export function Accordion({
  title,
  children,
  open,
  onToggle,
}: {
  title: string;
  children: ReactNode;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <ParchmentCard noPadding style={{ overflow: 'hidden' }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => {
          tapFeedback();
          onToggle();
        }}
        style={({ pressed }) => [styles.accordionHeader, { opacity: pressed ? 0.7 : 1 }]}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.accordionTitle}>{title}</Text>
        </View>
        <MaterialCommunityIcons
          name={open ? 'minus' : 'plus'}
          size={20}
          color={colors.goldDeep}
        />
      </Pressable>
      {open ? (
        <View style={styles.accordionBody}>
          <View style={{ height: 1, backgroundColor: 'rgba(148,112,47,0.22)', marginBottom: 13 }} />
          {children}
        </View>
      ) : null}
    </ParchmentCard>
  );
}

export function SourceNote({ children }: { children: ReactNode }) {
  return (
    <View
      style={{
        borderLeftWidth: 2,
        borderLeftColor: colors.goldMuted,
        paddingLeft: 11,
        paddingVertical: 2,
      }}
    >
      <Text style={styles.sourceNote}>{children}</Text>
    </View>
  );
}

export function QuoteCard({
  quote,
  attribution,
  dark = false,
}: {
  quote: string;
  attribution: string;
  dark?: boolean;
}) {
  return (
    <View
      style={[
        styles.quoteCard,
        dark ? styles.quoteCardDark : styles.quoteCardLight,
      ]}
    >
      <Text
        style={{
          fontFamily: fonts.script,
          fontSize: 42,
          lineHeight: 38,
          color: dark ? colors.gold : colors.goldDeep,
        }}
      >
        “
      </Text>
      <Text
        style={{
          fontFamily: fonts.bodyItalic,
          fontSize: dark ? 18 : 17,
          lineHeight: 28,
          color: dark ? colors.goldPale : colors.ink,
        }}
      >
        {quote}
      </Text>
      <Text
        style={{
          fontFamily: fonts.display,
          fontSize: 9.5,
          letterSpacing: 1.15,
          textTransform: 'uppercase',
          color: dark ? colors.gold : colors.goldDeep,
          marginTop: 10,
        }}
      >
        {attribution}
      </Text>
    </View>
  );
}

export function StepNumber({ number, tone = 'light' }: { number: number; tone?: 'light' | 'dark' }) {
  return (
    <View
      style={{
        width: 34,
        height: 34,
        borderRadius: 17,
        borderWidth: 1,
        borderColor: colors.goldMuted,
        backgroundColor: tone === 'dark' ? 'rgba(238,215,158,0.10)' : 'rgba(201,164,92,0.13)',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text
        style={{
          fontFamily: fonts.displayBold,
          fontSize: 14,
          color: tone === 'dark' ? colors.goldLight : colors.goldDeep,
        }}
      >
        {number}
      </Text>
    </View>
  );
}

export function Bullet({ children }: { children: ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
      <View style={{ paddingTop: 9 }}>
        <FleurDeLis size={11} color={colors.goldDeep} />
      </View>
      <Text style={[textStyles.body, { flex: 1 }]}>{children}</Text>
    </View>
  );
}

export function BodyText({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  return <Text style={[textStyles.body, style]}>{children}</Text>;
}

export function SmallText({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  return <Text style={[textStyles.bodySmall, style]}>{children}</Text>;
}

export function MedallionIcon({
  name,
  size = 44,
  special = false,
}: {
  name: IconName;
  size?: number;
  special?: boolean;
}) {
  return (
    <View
      style={[
        styles.medallion,
        special && styles.medallionSpecial,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <MaterialCommunityIcons
        name={name}
        size={size * 0.5}
        color={special ? colors.forest : colors.goldDeep}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.forest, overflow: 'hidden' },
  scrollContent: { paddingHorizontal: layout.gutter },
  contentColumn: { width: '100%', maxWidth: layout.maxWidth, alignSelf: 'center' },
  topBar: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  screenHeader: {
    alignItems: 'center',
    paddingTop: 6,
    paddingBottom: 22,
    gap: 8,
  },
  eyebrow: { ...textStyles.eyebrow, textAlign: 'center', color: colors.gold },
  screenTitle: { ...textStyles.screenTitle, textAlign: 'center' },
  screenSubtitle: {
    fontFamily: fonts.bodyItalic,
    fontSize: 16.5,
    lineHeight: 24,
    color: 'rgba(244,234,213,0.76)',
    textAlign: 'center',
    maxWidth: 520,
    marginTop: 2,
  },
  body: { gap: 17 },
  footer: { alignItems: 'center', paddingTop: 36, paddingBottom: 12 },
  footerPrayer: {
    fontFamily: fonts.bodyItalic,
    fontSize: 16,
    color: colors.goldPale,
    opacity: 0.8,
  },
  footerLink: {
    fontFamily: fonts.display,
    fontSize: 9,
    letterSpacing: 1.2,
    color: colors.gold,
    textTransform: 'uppercase',
    opacity: 0.65,
    textDecorationLine: 'underline',
  },
  parchment: {
    borderRadius: layout.radius,
    borderWidth: 1,
    borderColor: colors.goldMuted,
    backgroundColor: colors.ivory,
    ...shadows.card,
  },
  parchmentBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: layout.radius - 1,
    overflow: 'hidden',
  },
  parchmentPadding: { padding: 18 },
  innerHairline: {
    position: 'absolute',
    top: 5,
    left: 5,
    right: 5,
    bottom: 5,
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.28)',
    borderRadius: layout.radius - 5,
  },
  button: {
    minHeight: 50,
    borderRadius: 13,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  buttonSmall: { minHeight: 42, paddingVertical: 9, borderRadius: 11 },
  buttonOutline: {
    borderColor: 'rgba(148,112,47,0.42)',
    backgroundColor: 'rgba(201,164,92,0.10)',
  },
  buttonDark: {
    backgroundColor: 'rgba(7,26,17,0.55)',
    borderColor: 'rgba(238,215,158,0.28)',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: 'rgba(238,215,158,0.28)',
    backgroundColor: 'rgba(7,26,17,0.38)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonDark: {
    borderColor: 'rgba(148,112,47,0.35)',
    backgroundColor: 'rgba(201,164,92,0.10)',
  },
  menuCard: { paddingVertical: 13, paddingHorizontal: 13 },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  medallion: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.goldMuted,
    backgroundColor: 'rgba(201,164,92,0.11)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  medallionSpecial: {
    backgroundColor: colors.gold,
    borderColor: colors.goldLight,
  },
  menuTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 18.5,
    lineHeight: 22,
    color: colors.ink,
  },
  menuSubtitle: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 18,
    color: colors.inkSoft,
  },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(201,164,92,0.17)',
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.28)',
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    fontFamily: fonts.display,
    fontSize: 8,
    letterSpacing: 0.9,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  artFrame: {
    borderWidth: 2,
    borderColor: colors.gold,
    backgroundColor: colors.forestDeep,
    padding: 4,
    ...shadows.card,
  },
  artInner: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(238,215,158,0.38)',
  },
  artGoldTint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(14, 47, 31, 0.10)',
  },
  artCaption: {
    position: 'absolute',
    left: 8,
    right: 8,
    bottom: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(4, 17, 10, 0.58)',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  artCaptionText: {
    fontFamily: fonts.bodyItalic,
    fontSize: 11.5,
    lineHeight: 15.5,
    color: colors.goldPale,
    textAlign: 'center',
    opacity: 0.95,
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 17,
    paddingVertical: 15,
  },
  accordionTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 18,
    lineHeight: 23,
    color: colors.ink,
  },
  accordionBody: { paddingHorizontal: 17, paddingBottom: 17 },
  sourceNote: {
    fontFamily: fonts.bodyItalic,
    fontSize: 13,
    lineHeight: 19,
    color: colors.inkMuted,
  },
  quoteCard: {
    borderRadius: layout.radius,
    padding: 18,
    borderWidth: 1,
  },
  quoteCardLight: {
    backgroundColor: 'rgba(201,164,92,0.11)',
    borderColor: 'rgba(148,112,47,0.25)',
  },
  quoteCardDark: {
    backgroundColor: 'rgba(238,215,158,0.06)',
    borderColor: 'rgba(238,215,158,0.20)',
  },
});
