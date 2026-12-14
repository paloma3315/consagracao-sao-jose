import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, type Href } from 'expo-router';
import type { ComponentProps } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GoldDivider, Lily } from '@/components/ornaments';
import {
  ArtFrame,
  BrandMark,
  GoldButton,
  MenuCard,
  ParchmentCard,
  Pill,
  ProgressBar,
  ProgressRing,
  QuoteCard,
  ScreenBackground,
  SectionTitle,
  tapFeedback,
} from '@/components/ui';
import { formatLong, humanDaysUntil } from '@/lib/dates';
import { getPlanStatus, usePlan } from '@/state/plan-context';
import { colors, fonts, layout } from '@/theme';

const saintJosephArt = require('../../assets/art/sao-jose-murillo.jpg');

const menu: {
  title: string;
  subtitle: string;
  icon: ComponentProps<typeof MaterialCommunityIcons>['name'];
  route: Href;
  special?: boolean;
}[] = [
  {
    title: 'Conheça São José',
    subtitle: 'Sua vida, sua missão e suas virtudes',
    icon: 'book-open-page-variant-outline',
    route: '/conheca',
  },
  {
    title: 'O que é a consagração?',
    subtitle: 'Sentido, liberdade e compromisso',
    icon: 'hands-pray',
    route: '/consagracao',
  },
  {
    title: 'Preparação dos 33 dias',
    subtitle: 'Meditações e orações para cada dia',
    icon: 'calendar-heart',
    route: '/preparacao',
  },
  {
    title: 'Escolha a sua data',
    subtitle: 'O app calcula o início da caminhada',
    icon: 'calendar-star',
    route: '/data',
  },
  {
    title: 'Orações a São José',
    subtitle: 'Orações tradicionais, ladainha e súplicas',
    icon: 'candle',
    route: '/oracoes',
  },
  {
    title: 'Dúvidas frequentes',
    subtitle: 'Respostas claras e acolhedoras',
    icon: 'help-circle-outline',
    route: '/duvidas',
  },
  {
    title: 'Datas dedicadas',
    subtitle: 'Solenidades, festas e devoções',
    icon: 'calendar-month-outline',
    route: '/datas',
  },
  {
    title: 'Meu progresso',
    subtitle: 'Retome de onde parou',
    icon: 'chart-donut',
    route: '/progresso',
  },
  {
    title: 'Dia da consagração',
    subtitle: 'Como preparar e viver esse momento',
    icon: 'star-four-points-outline',
    route: '/dia-consagracao',
  },
  {
    title: 'Ato de consagração',
    subtitle: 'A oração de entrega a São José',
    icon: 'script-text-outline',
    route: '/ato-consagracao',
    special: true,
  },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { plan } = usePlan();
  const status = getPlanStatus(plan);
  const imageWidth = Math.min(170, Math.max(112, width * 0.33));
  const progress = status.completedCount / 33;

  return (
    <View style={styles.screen}>
      <ScreenBackground />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 8,
          paddingBottom: insets.bottom + 42,
          paddingHorizontal: layout.gutter,
        }}
      >
        <View style={styles.column}>
          <View style={styles.topBar}>
            <BrandMark />
            <View style={{ flex: 1 }} />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Sobre o aplicativo, fontes e privacidade"
              hitSlop={10}
              onPress={() => {
                tapFeedback();
                router.push('/fontes');
              }}
              style={({ pressed }) => [styles.infoButton, { opacity: pressed ? 0.6 : 1 }]}
            >
              <MaterialCommunityIcons
                name="information-outline"
                size={18}
                color={colors.goldLight}
              />
            </Pressable>
          </View>

          <View style={styles.heroTitle}>
            <View style={styles.eyebrowRow}>
              <View style={styles.eyebrowLine} />
              <Text style={styles.eyebrow}>Devoção e caminhada de fé</Text>
              <View style={styles.eyebrowLine} />
            </View>
            <Text style={styles.titleLead}>Consagração a</Text>
            <Text style={styles.titleScript}>São José</Text>
            <GoldDivider width={210} style={{ marginTop: 3, marginBottom: 14 }} />
            <Text style={styles.heroSubtitle}>
              33 dias de oração, silêncio e entrega sob a proteção do guardião do Redentor.
            </Text>
          </View>

          <ParchmentCard noPadding style={{ marginTop: 22 }}>
            <View style={{ flexDirection: 'row', alignItems: 'stretch' }}>
              <ArtFrame
                source={saintJosephArt}
                width={imageWidth}
                height={imageWidth * 1.42}
                arch
                style={{ margin: 10, marginRight: 4, alignSelf: 'center' }}
              />
              <View style={styles.heroCardText}>
                <Pill>Ide a José</Pill>
                <Text style={styles.heroCardTitle}>Um pai para a sua caminhada</Text>
                <Text style={styles.heroCardBody}>
                  São José guardou Jesus e Maria com um amor discreto e fiel. Hoje, ele
                  continua a nos ensinar a confiar, servir e permanecer.
                </Text>
                <Pressable
                  accessibilityRole="link"
                  onPress={() => {
                    tapFeedback();
                    router.push('/conheca');
                  }}
                  hitSlop={8}
                  style={({ pressed }) => [
                    styles.inlineLink,
                    { opacity: pressed ? 0.55 : 1 },
                  ]}
                >
                  <Text style={styles.inlineLinkText}>Conhecer São José</Text>
                  <MaterialCommunityIcons
                    name="arrow-right"
                    size={15}
                    color={colors.goldDeep}
                  />
                </Pressable>
              </View>
            </View>
          </ParchmentCard>

          {plan ? (
            <ParchmentCard style={{ marginTop: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                <ProgressRing progress={progress} size={82} tone="light" />
                <View style={{ flex: 1, gap: 3 }}>
                  <Text style={styles.cardEyebrow}>Sua caminhada</Text>
                  <Text style={styles.progressTitle}>
                    {status.isComplete
                      ? 'Caminhada concluída'
                      : status.nextDay
                        ? `Dia ${status.nextDay} de 33`
                        : 'Sua preparação'}
                  </Text>
                  <Text style={styles.progressMeta}>
                    {status.isConsecrated
                      ? `Consagração realizada em ${formatLong(plan.consecrationDate)}`
                      : status.daysToConsecration !== null && status.daysToConsecration >= 0
                        ? `Consagração em ${formatLong(plan.consecrationDate)} · ${humanDaysUntil(plan.consecrationDate)}`
                        : 'Sua data passou. Você pode continuar de onde parou ou escolher uma nova data.'}
                  </Text>
                </View>
              </View>
              <View style={{ marginTop: 13, gap: 11 }}>
                <ProgressBar progress={progress} tone="light" />
                <GoldButton
                  label={
                    status.isComplete
                      ? 'Rever minha consagração'
                      : status.nextDay
                        ? `Continuar dia ${status.nextDay}`
                        : 'Ver minha preparação'
                  }
                  icon={status.isComplete ? 'star-four-points' : 'arrow-right'}
                  onPress={() => {
                    if (status.isComplete) {
                      router.push('/progresso');
                    } else if (status.nextDay) {
                      router.push({
                        pathname: '/preparacao/[dia]',
                        params: { dia: String(status.nextDay) },
                      });
                    } else {
                      router.push('/progresso');
                    }
                  }}
                />
                <Pressable
                  accessibilityRole="link"
                  onPress={() => {
                    tapFeedback();
                    router.push('/progresso');
                  }}
                  hitSlop={8}
                  style={({ pressed }) => [
                    styles.centeredLink,
                    { opacity: pressed ? 0.55 : 1 },
                  ]}
                >
                  <Text style={styles.centeredLinkText}>Ver meu progresso</Text>
                </Pressable>
              </View>
            </ParchmentCard>
          ) : (
            <ParchmentCard style={{ marginTop: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={styles.startIcon}>
                  <MaterialCommunityIcons
                    name="calendar-star"
                    size={23}
                    color={colors.forest}
                  />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.cardEyebrow}>Comece aqui</Text>
                  <Text style={styles.startTitle}>Escolha a sua data</Text>
                </View>
              </View>
              <Text style={styles.startBody}>
                Escolha o dia em que deseja se consagrar. O aplicativo calcula
                automaticamente os 33 dias e acompanha cada etapa com você.
              </Text>
              <GoldButton
                label="Escolher minha data"
                icon="calendar-check-outline"
                onPress={() => router.push('/data')}
                style={{ marginTop: 14 }}
              />
              <Pressable
                accessibilityRole="link"
                onPress={() => {
                  tapFeedback();
                  router.push('/consagracao');
                }}
                hitSlop={8}
                style={({ pressed }) => [
                  styles.centeredLink,
                  { opacity: pressed ? 0.55 : 1, marginTop: 11 },
                ]}
              >
                <Text style={styles.centeredLinkText}>Entender a consagração</Text>
              </Pressable>
            </ParchmentCard>
          )}

          <View style={styles.menuHeader}>
            <SectionTitle
              eyebrow="Explore"
              title="Um caminho para cada passo"
              tone="dark"
              align="center"
            />
          </View>

          <View style={{ gap: 10 }}>
            {menu.map((item) => (
              <MenuCard
                key={item.title}
                title={item.title}
                subtitle={item.subtitle}
                icon={item.icon}
                special={item.special}
                badge={
                  item.route === '/progresso' && plan
                    ? `${status.completedCount} de 33 dias`
                    : undefined
                }
                onPress={() => router.push(item.route)}
              />
            ))}
          </View>

          <View style={{ marginTop: 26 }}>
            <QuoteCard
              dark
              quote="Todos podem encontrar em São José – o homem que passa despercebido, o homem da presença quotidiana discreta e escondida – um intercessor, um amparo e uma guia nos momentos de dificuldade."
              attribution="Papa Francisco · Patris Corde, prólogo"
            />
          </View>

          <View style={styles.footer}>
            <GoldDivider width={170} />
            <Lily size={48} style={{ marginTop: 8, marginBottom: 2 }} />
            <Text style={styles.footerPrayer}>São José, rogai por nós.</Text>
            <Text style={styles.footerNote}>
              Um aplicativo católico de formação, oração e devoção.
            </Text>
            <Pressable
              accessibilityRole="link"
              onPress={() => router.push('/fontes')}
              hitSlop={10}
              style={{ marginTop: 13 }}
            >
              <Text style={styles.footerLink}>Fontes, créditos e privacidade</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.forest, overflow: 'hidden' },
  column: { width: '100%', maxWidth: layout.maxWidth, alignSelf: 'center' },
  topBar: { height: 42, flexDirection: 'row', alignItems: 'center' },
  infoButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: 'rgba(238,215,158,0.26)',
    backgroundColor: 'rgba(7,26,17,0.32)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: { alignItems: 'center', paddingTop: 20 },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 12,
  },
  eyebrowLine: {
    width: 23,
    height: 1,
    backgroundColor: colors.gold,
    opacity: 0.55,
  },
  eyebrow: {
    fontFamily: fonts.display,
    fontSize: 9,
    letterSpacing: 1.7,
    color: colors.goldLight,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  titleLead: {
    fontFamily: fonts.display,
    fontSize: 23,
    lineHeight: 30,
    letterSpacing: 2,
    color: colors.goldPale,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  titleScript: {
    fontFamily: fonts.script,
    fontSize: 76,
    lineHeight: 82,
    color: colors.goldLight,
    textAlign: 'center',
    marginTop: -7,
    paddingHorizontal: 6,
    textShadowColor: 'rgba(201,164,92,0.22)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 18,
  },
  heroSubtitle: {
    fontFamily: fonts.bodyItalic,
    fontSize: 16,
    lineHeight: 23,
    color: 'rgba(244,234,213,0.74)',
    textAlign: 'center',
    maxWidth: 470,
    paddingHorizontal: 6,
  },
  heroCardText: {
    flex: 1,
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 16,
    paddingRight: 14,
    paddingLeft: 4,
  },
  heroCardTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 20,
    lineHeight: 23,
    color: colors.ink,
  },
  heroCardBody: {
    fontFamily: fonts.body,
    fontSize: 14.3,
    lineHeight: 19.5,
    color: colors.inkSoft,
  },
  inlineLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 5,
    alignSelf: 'flex-start',
  },
  inlineLinkText: {
    fontFamily: fonts.display,
    fontSize: 8.2,
    letterSpacing: 0.7,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  cardEyebrow: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.55,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  progressTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 21,
    lineHeight: 24,
    color: colors.ink,
  },
  progressMeta: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.inkSoft,
  },
  startIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.gold,
    borderWidth: 1,
    borderColor: colors.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 22,
    lineHeight: 25,
    color: colors.ink,
  },
  startBody: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 21,
    color: colors.inkSoft,
    marginTop: 11,
  },
  centeredLink: { alignItems: 'center', justifyContent: 'center' },
  centeredLinkText: {
    fontFamily: fonts.display,
    fontSize: 9,
    letterSpacing: 1.15,
    color: colors.goldDeep,
    textTransform: 'uppercase',
    textDecorationLine: 'underline',
    opacity: 0.85,
  },
  menuHeader: { alignItems: 'center', paddingTop: 30, paddingBottom: 15 },
  footer: { alignItems: 'center', paddingTop: 34 },
  footerPrayer: {
    fontFamily: fonts.bodyItalic,
    fontSize: 16.5,
    color: colors.goldPale,
    opacity: 0.84,
  },
  footerNote: {
    fontFamily: fonts.body,
    fontSize: 12.5,
    lineHeight: 17,
    color: 'rgba(244,234,213,0.46)',
    textAlign: 'center',
    marginTop: 9,
  },
  footerLink: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.15,
    color: colors.gold,
    textTransform: 'uppercase',
    opacity: 0.62,
    textDecorationLine: 'underline',
  },
});
