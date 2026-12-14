import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { diasPorEtapa } from '@/content/dias';
import type { DayContent } from '@/content/types';
import { FleurDeLis } from '@/components/ornaments';
import {
  GoldButton,
  ParchmentCard,
  Pill,
  ProgressBar,
  ProgressRing,
  Screen,
  SectionTitle,
  SmallText,
  tapFeedback,
} from '@/components/ui';
import {
  formatLong,
  formatShort,
  todayKey,
} from '@/lib/dates';
import {
  getPlanStatus,
  planDateForDay,
  usePlan,
} from '@/state/plan-context';
import { colors, fonts } from '@/theme';

function DayRow({
  day,
  plan,
  completed,
  onPress,
}: {
  day: DayContent;
  plan: ReturnType<typeof usePlan>['plan'];
  completed: boolean;
  onPress: () => void;
}) {
  const isToday = plan ? planDateForDay(plan, day.dia) === todayKey() : false;
  const isFinal = day.dia === 33;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Dia ${day.dia}: ${day.titulo}`}
      onPress={() => {
        tapFeedback();
        onPress();
      }}
      style={({ pressed }) => [
        styles.dayRow,
        isFinal && styles.dayRowFinal,
        { opacity: pressed ? 0.72 : 1 },
      ]}
    >
      <View
        style={[
          styles.dayNumber,
          completed && styles.dayNumberCompleted,
          isFinal && !completed && styles.dayNumberFinal,
        ]}
      >
        {completed ? (
          <MaterialCommunityIcons name="check" size={16} color={colors.forest} />
        ) : (
          <Text style={[styles.dayNumberText, isFinal && styles.dayNumberTextFinal]}>
            {day.dia}
          </Text>
        )}
      </View>
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
          <Text style={[styles.dayTitle, isFinal && { color: colors.goldDeep }]}>
            {day.titulo}
          </Text>
          {isToday && !completed ? <Pill tone="green">Hoje</Pill> : null}
          {isFinal ? <Pill>Dia 33</Pill> : null}
        </View>
        <Text style={styles.daySubtitle} numberOfLines={2}>
          {day.subtitulo}
        </Text>
        {plan ? (
          <Text style={styles.dayDate}>
            {formatShort(planDateForDay(plan, day.dia))}
            {completed ? ' · concluído' : ''}
          </Text>
        ) : null}
      </View>
      <MaterialCommunityIcons
        name="chevron-right"
        size={21}
        color={isFinal ? colors.goldDeep : 'rgba(77,95,81,0.55)'}
      />
    </Pressable>
  );
}

export default function PreparacaoScreen() {
  const { plan } = usePlan();
  const status = getPlanStatus(plan);
  const completed = new Set(plan?.completedDays ?? []);
  const progress = status.completedCount / 33;

  return (
    <Screen
      eyebrow="Caminhar com São José"
      title="Preparação dos 33 dias"
      subtitle="Um dia de cada vez, com a Palavra, o silêncio e a oração."
    >
      <ParchmentCard>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <ProgressRing progress={progress} size={78} tone="light" />
          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrow}>Sua preparação</Text>
            <Text style={styles.progressTitle}>
              {status.isConsecrated
                ? 'Consagração realizada'
                : `${status.completedCount} de 33 dias`}
            </Text>
            <Text style={styles.progressSub}>
              {plan
                ? `Início em ${formatLong(plan.startDate)}`
                : 'Escolha uma data para começar o acompanhamento.'}
            </Text>
          </View>
        </View>
        <View style={{ marginTop: 13 }}>
          <ProgressBar progress={progress} tone="light" />
        </View>
        {plan ? (
          <View style={{ marginTop: 13 }}>
            <GoldButton
              label={
                status.nextDay
                  ? status.nextDay === 33
                    ? 'Ir para o dia da consagração'
                    : `Continuar dia ${status.nextDay}`
                  : 'Rever minha caminhada'
              }
              icon="arrow-right"
              onPress={() => {
                if (status.nextDay) {
                  router.push({
                    pathname: '/preparacao/[dia]',
                    params: { dia: String(status.nextDay) },
                  });
                } else {
                  router.push('/progresso');
                }
              }}
            />
          </View>
        ) : (
          <View style={{ marginTop: 13 }}>
            <GoldButton
              label="Escolher minha data"
              icon="calendar-check-outline"
              onPress={() => router.push('/data')}
            />
          </View>
        )}
        {plan ? (
          <Pressable
            accessibilityRole="link"
            hitSlop={8}
            onPress={() => router.push('/progresso')}
            style={({ pressed }) => [
              styles.centeredLink,
              { opacity: pressed ? 0.55 : 1 },
            ]}
          >
            <Text style={styles.centeredLinkText}>Ver meu progresso</Text>
          </Pressable>
        ) : null}
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="Como funciona" eyebrow="33 dias, um encontro por dia" />
        <SmallText style={{ marginTop: 10 }}>
          Cada dia traz uma meditação, uma passagem da Escritura, uma pergunta para o
          silêncio e uma prece. Reserve de 10 a 20 minutos. Se perder um dia, retome com
          serenidade: a fidelidade é mais importante que a perfeição.
        </SmallText>
        <View style={styles.infoRow}>
          <FleurDeLis size={14} />
          <Text style={styles.infoText}>
            O 33º dia é o próprio dia da consagração. O início é calculado 32 dias antes
            da data escolhida.
          </Text>
        </View>
      </ParchmentCard>

      {diasPorEtapa.map((etapa) => (
        <View key={etapa.label} style={{ gap: 10 }}>
          <View style={styles.phaseHeader}>
            <Text style={styles.phaseEyebrow}>
              Dias {etapa.from}–{etapa.to}
            </Text>
            <Text style={styles.phaseTitle}>{etapa.label}</Text>
          </View>
          <ParchmentCard noPadding>
            {etapa.dias.map((day, index) => (
              <View key={day.dia}>
                <DayRow
                  day={day}
                  plan={plan}
                  completed={completed.has(day.dia)}
                  onPress={() =>
                    router.push({
                      pathname: '/preparacao/[dia]',
                      params: { dia: String(day.dia) },
                    })
                  }
                />
                {index < etapa.dias.length - 1 ? <View style={styles.hairline} /> : null}
              </View>
            ))}
          </ParchmentCard>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.4,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  progressTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 21,
    lineHeight: 24,
    color: colors.ink,
  },
  progressSub: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.inkSoft,
  },
  centeredLink: { alignItems: 'center', marginTop: 11 },
  centeredLinkText: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.1,
    color: colors.goldDeep,
    textTransform: 'uppercase',
    textDecorationLine: 'underline',
  },
  infoRow: {
    flexDirection: 'row',
    gap: 9,
    alignItems: 'flex-start',
    marginTop: 13,
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: 'rgba(148,112,47,0.18)',
  },
  infoText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 13.7,
    lineHeight: 19,
    color: colors.inkSoft,
  },
  phaseHeader: {
    marginTop: 8,
    alignItems: 'center',
    gap: 2,
  },
  phaseEyebrow: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.4,
    color: colors.gold,
    textTransform: 'uppercase',
  },
  phaseTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 20,
    lineHeight: 24,
    color: colors.goldPale,
    textAlign: 'center',
  },
  dayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  dayRowFinal: { backgroundColor: 'rgba(201,164,92,0.08)' },
  dayNumber: {
    width: 35,
    height: 35,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.34)',
    backgroundColor: 'rgba(201,164,92,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayNumberCompleted: {
    backgroundColor: colors.gold,
    borderColor: colors.goldDeep,
  },
  dayNumberFinal: {
    backgroundColor: colors.goldPale,
    borderColor: colors.gold,
  },
  dayNumberText: {
    fontFamily: fonts.displayBold,
    fontSize: 12,
    color: colors.goldDeep,
  },
  dayNumberTextFinal: { fontSize: 11, letterSpacing: 0.3 },
  dayTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 17,
    lineHeight: 21,
    color: colors.ink,
    flexShrink: 1,
  },
  daySubtitle: {
    fontFamily: fonts.body,
    fontSize: 13.2,
    lineHeight: 17.5,
    color: colors.inkSoft,
    marginTop: 1,
  },
  dayDate: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 0.8,
    color: colors.goldDeep,
    textTransform: 'uppercase',
    marginTop: 3,
    opacity: 0.85,
  },
  hairline: {
    height: 1,
    backgroundColor: 'rgba(148,112,47,0.15)',
    marginHorizontal: 14,
  },
});
