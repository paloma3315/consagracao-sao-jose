import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getDay } from '@/content/dias';
import { FleurDeLis } from '@/components/ornaments';
import {
  ArtFrame,
  GoldButton,
  ParchmentCard,
  Pill,
  Screen,
  SectionTitle,
  SmallText,
  SourceNote,
  successFeedback,
  tapFeedback,
} from '@/components/ui';
import { formatLong } from '@/lib/dates';
import {
  planDateForDay,
  usePlan,
} from '@/state/plan-context';
import { colors, fonts } from '@/theme';

const flightArt = require('../../../assets/art/fuga-egito-murillo.jpg');
const carpenterArt = require('../../../assets/art/sao-jose-carpinteiro-la-tour.jpg');
const tendernessArt = require('../../../assets/art/sao-jose-guido-reni.jpg');

const artByDay: Record<number, { source: number; caption: string }> = {
  10: {
    source: flightArt,
    caption: 'Murillo · c. 1647-1650',
  },
  14: {
    source: carpenterArt,
    caption: 'Georges de La Tour · c. 1642',
  },
  22: {
    source: tendernessArt,
    caption: 'Guido Reni · c. 1635-1640',
  },
};

export default function DayScreen() {
  const params = useLocalSearchParams<{ dia?: string }>();
  const dia = Number(params.dia);
  const content = Number.isInteger(dia) ? getDay(dia) : undefined;
  const { plan, completeDay, uncompleteDay } = usePlan();

  if (!content) {
    return (
      <Screen eyebrow="Preparação" title="Dia não encontrado">
        <ParchmentCard>
          <Text style={styles.body}>
            Este dia não existe na preparação. Volte à lista dos 33 dias e escolha uma
            opção.
          </Text>
          <GoldButton
            label="Voltar à preparação"
            onPress={() => router.replace('/preparacao')}
            style={{ marginTop: 14 }}
          />
        </ParchmentCard>
      </Screen>
    );
  }

  const completed = plan?.completedDays.includes(content.dia) ?? false;
  const isFinal = content.dia === 33;
  const art = artByDay[content.dia];
  const dayDate = plan ? planDateForDay(plan, content.dia) : null;

  return (
    <Screen
      eyebrow={`Dia ${content.dia} de 33`}
      title={content.titulo}
      subtitle={content.subtitulo}
    >
      <View style={styles.statusRow}>
        <Pill>{content.etapa}</Pill>
        {dayDate ? <Text style={styles.dateText}>{formatLong(dayDate)}</Text> : null}
        {completed ? (
          <View style={styles.completedPill}>
            <MaterialCommunityIcons name="check" size={12} color={colors.forest} />
            <Text style={styles.completedText}>Concluído</Text>
          </View>
        ) : null}
      </View>

      <ParchmentCard>
        <View style={styles.scriptureTop}>
          <FleurDeLis size={15} />
          <Text style={styles.scriptureRef}>{content.escritura}</Text>
        </View>
        {content.citacao ? (
          <Text style={styles.scriptureQuote}>{content.citacao}</Text>
        ) : null}
        <View style={styles.scriptureRule} />
        {content.meditacao.map((paragraph, index) => (
          <Text key={`meditacao-${index}`} style={styles.meditation}>
            {paragraph}
          </Text>
        ))}
      </ParchmentCard>

      {art ? <ArtFrame source={art.source} height={290} caption={art.caption} /> : null}

      <View style={styles.silenceCard}>
        <View style={styles.silenceIcon}>
          <MaterialCommunityIcons name="moon-waning-crescent" size={19} color={colors.goldLight} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.silenceEyebrow}>Para o silêncio</Text>
          <Text style={styles.silenceText}>{content.silencio}</Text>
        </View>
      </View>

      <ParchmentCard>
        <SectionTitle title="Prece do dia" eyebrow="Rezar com confiança" />
        <Text style={styles.prayer}>{content.prece}</Text>
        <Text style={styles.prayerNote}>Prece composta para este aplicativo.</Text>
        {content.fonte ? (
          <View style={{ marginTop: 12 }}>
            <SourceNote>{content.fonte}</SourceNote>
          </View>
        ) : null}
      </ParchmentCard>

      <ParchmentCard>
        {isFinal ? (
          <>
            <SectionTitle title="O dia da entrega" eyebrow="Coroar a caminhada" />
            <SmallText style={{ marginTop: 9 }}>
              Se ainda não rezou o Ato de Consagração, este é o momento. Se já rezou,
              pode registrar o dia e seguir para a renovação diária.
            </SmallText>
            <View style={{ marginTop: 14, gap: 10 }}>
              <GoldButton
                label="Rezar o Ato de Consagração"
                icon="script-text-outline"
                onPress={() => router.push('/ato-consagracao')}
              />
              {plan && !completed ? (
                <GoldButton
                  label="Já rezei: marcar como concluído"
                  variant="secondary"
                  onPress={() => {
                    successFeedback();
                    completeDay(33);
                  }}
                />
              ) : null}
              <GoldButton
                label="Ver orientações do dia"
                variant="secondary"
                onPress={() => router.push('/dia-consagracao')}
              />
            </View>
          </>
        ) : completed ? (
          <>
            <View style={styles.doneHeader}>
              <View style={styles.doneCheck}>
                <MaterialCommunityIcons name="check" size={20} color={colors.forest} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.doneTitle}>Dia concluído</Text>
                <Text style={styles.doneText}>
                  Que esta Palavra continue a frutificar no seu cotidiano. Você pode
                  reler quando quiser.
                </Text>
              </View>
            </View>
            <View style={{ marginTop: 14, gap: 10 }}>
              {content.dia < 33 ? (
                <GoldButton
                  label="Ir para o próximo dia"
                  icon="arrow-right"
                  onPress={() =>
                    router.replace({
                      pathname: '/preparacao/[dia]',
                      params: { dia: String(content.dia + 1) },
                    })
                  }
                />
              ) : (
                <GoldButton
                  label="Ver meu progresso"
                  icon="chart-donut"
                  onPress={() => router.push('/progresso')}
                />
              )}
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  tapFeedback();
                  uncompleteDay(content.dia);
                }}
                style={({ pressed }) => [
                  styles.uncomplete,
                  { opacity: pressed ? 0.55 : 1 },
                ]}
              >
                <Text style={styles.uncompleteText}>Desmarcar este dia</Text>
              </Pressable>
            </View>
          </>
        ) : plan ? (
          <>
            <SectionTitle title="Concluir este dia" eyebrow="Um passo de cada vez" />
            <SmallText style={{ marginTop: 8 }}>
              Depois de ler e rezar, registre o dia. Isso ajuda você a retomar de onde
              parou e a acompanhar sua caminhada.
            </SmallText>
            <GoldButton
              label="Concluir este dia"
              icon="check"
              onPress={() => {
                successFeedback();
                completeDay(content.dia);
              }}
              style={{ marginTop: 14 }}
            />
          </>
        ) : (
          <>
            <SectionTitle title="Comece sua preparação" eyebrow="Escolha uma data" />
            <SmallText style={{ marginTop: 8 }}>
              Você pode ler este dia agora, mas o acompanhamento fica mais bonito quando
              há uma data escolhida e um caminho a percorrer.
            </SmallText>
            <GoldButton
              label="Escolher minha data"
              icon="calendar-check-outline"
              onPress={() => router.push('/data')}
              style={{ marginTop: 14 }}
            />
          </>
        )}
      </ParchmentCard>

      <View style={styles.navRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dia anterior"
          disabled={content.dia <= 1}
          onPress={() =>
            router.replace({
              pathname: '/preparacao/[dia]',
              params: { dia: String(content.dia - 1) },
            })
          }
          style={({ pressed }) => [
            styles.navButton,
            content.dia <= 1 && styles.navDisabled,
            { opacity: pressed ? 0.6 : 1 },
          ]}
        >
          <MaterialCommunityIcons
            name="chevron-left"
            size={20}
            color={content.dia <= 1 ? colors.inkMuted : colors.goldDeep}
          />
          <Text style={[styles.navText, content.dia <= 1 && { color: colors.inkMuted }]}>
            Anterior
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Próximo dia"
          disabled={content.dia >= 33}
          onPress={() =>
            router.replace({
              pathname: '/preparacao/[dia]',
              params: { dia: String(content.dia + 1) },
            })
          }
          style={({ pressed }) => [
            styles.navButton,
            content.dia >= 33 && styles.navDisabled,
            { opacity: pressed ? 0.6 : 1 },
          ]}
        >
          <Text style={[styles.navText, content.dia >= 33 && { color: colors.inkMuted }]}>
            Próximo
          </Text>
          <MaterialCommunityIcons
            name="chevron-right"
            size={20}
            color={content.dia >= 33 ? colors.inkMuted : colors.goldDeep}
          />
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    flexWrap: 'wrap',
  },
  dateText: {
    fontFamily: fonts.bodyItalic,
    fontSize: 13.5,
    color: colors.goldPale,
    opacity: 0.7,
  },
  completedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    backgroundColor: colors.gold,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  completedText: {
    fontFamily: fonts.display,
    fontSize: 8,
    letterSpacing: 1,
    color: colors.forest,
    textTransform: 'uppercase',
  },
  scriptureTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    justifyContent: 'center',
    marginBottom: 9,
  },
  scriptureRef: {
    fontFamily: fonts.display,
    fontSize: 9.5,
    letterSpacing: 1.3,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  scriptureQuote: {
    fontFamily: fonts.bodyItalic,
    fontSize: 19,
    lineHeight: 27,
    color: colors.goldDeep,
    textAlign: 'center',
    marginBottom: 12,
  },
  scriptureRule: {
    height: 1,
    backgroundColor: 'rgba(148,112,47,0.24)',
    marginBottom: 13,
  },
  meditation: {
    fontFamily: fonts.body,
    fontSize: 17.2,
    lineHeight: 27,
    color: colors.ink,
    marginBottom: 12,
  },
  silenceCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(238,215,158,0.24)',
    backgroundColor: 'rgba(7,26,17,0.55)',
    padding: 17,
  },
  silenceIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: 'rgba(238,215,158,0.24)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(238,215,158,0.06)',
  },
  silenceEyebrow: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.4,
    color: colors.gold,
    textTransform: 'uppercase',
  },
  silenceText: {
    fontFamily: fonts.bodyItalic,
    fontSize: 18,
    lineHeight: 26,
    color: colors.goldPale,
    marginTop: 3,
  },
  prayer: {
    fontFamily: fonts.bodyItalic,
    fontSize: 18,
    lineHeight: 28,
    color: colors.ink,
    marginTop: 12,
  },
  prayerNote: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    lineHeight: 16,
    color: colors.inkMuted,
    marginTop: 10,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.ink,
  },
  doneHeader: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  doneCheck: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 20,
    lineHeight: 24,
    color: colors.ink,
  },
  doneText: {
    fontFamily: fonts.body,
    fontSize: 14.5,
    lineHeight: 21,
    color: colors.inkSoft,
    marginTop: 3,
  },
  uncomplete: { alignItems: 'center', paddingVertical: 4 },
  uncompleteText: {
    fontFamily: fonts.bodyItalic,
    fontSize: 13.5,
    color: colors.inkMuted,
    textDecorationLine: 'underline',
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(238,215,158,0.22)',
    backgroundColor: 'rgba(7,26,17,0.35)',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  navDisabled: {
    borderColor: 'rgba(238,215,158,0.10)',
    backgroundColor: 'rgba(7,26,17,0.18)',
  },
  navText: {
    fontFamily: fonts.display,
    fontSize: 9,
    letterSpacing: 1,
    color: colors.goldPale,
    textTransform: 'uppercase',
  },
});
