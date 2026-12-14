import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  GoldButton,
  ParchmentCard,
  ProgressBar,
  ProgressRing,
  Screen,
  SectionTitle,
  SmallText,
  successFeedback,
  tapFeedback,
} from '@/components/ui';
import {
  formatLong,
  humanDaysUntil,
  todayKey,
} from '@/lib/dates';
import {
  getPlanStatus,
  planDateForDay,
  usePlan,
} from '@/state/plan-context';
import { colors, fonts } from '@/theme';

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function ProgressoScreen() {
  const { plan, resetPlan } = usePlan();
  const status = getPlanStatus(plan);
  const [confirmingReset, setConfirmingReset] = useState(false);

  if (!plan) {
    return (
      <Screen
        eyebrow="Sua caminhada"
        title="Meu progresso"
        subtitle="Acompanhe os dias já realizados e retome de onde parou."
      >
        <ParchmentCard>
          <View style={styles.emptyIcon}>
            <MaterialCommunityIcons name="chart-donut" size={31} color={colors.goldDeep} />
          </View>
          <Text style={styles.emptyTitle}>Sua caminhada ainda não começou</Text>
          <Text style={styles.emptyText}>
            Escolha a data da sua consagração. A partir dela, o aplicativo acompanha os
            33 dias, guarda o seu progresso e ajuda você a retomar de onde parou.
          </Text>
          <View style={{ marginTop: 16, gap: 10 }}>
            <GoldButton
              label="Escolher minha data"
              icon="calendar-check-outline"
              onPress={() => router.push('/data')}
            />
            <GoldButton
              label="Conhecer os 33 dias"
              variant="secondary"
              onPress={() => router.push('/preparacao')}
            />
          </View>
        </ParchmentCard>

        <ParchmentCard>
          <SectionTitle title="O que você encontrará aqui" eyebrow="Acompanhar sem ansiedade" />
          <SmallText style={{ marginTop: 10 }}>
            Verá quantos dias já concluiu, qual é o próximo dia e quanto falta para a
            consagração. Poderá abrir qualquer meditação novamente e alterar a data sem
            perder o caminho já percorrido.
          </SmallText>
        </ParchmentCard>
      </Screen>
    );
  }

  const progress = status.completedCount / 33;
  const isPast = status.daysToConsecration !== null && status.daysToConsecration < 0;
  const daysLeft = 33 - status.completedCount;
  const days = Array.from({ length: 33 }, (_, index) => index + 1);
  const today = todayKey();

  const continueLabel = status.isComplete
    ? 'Rever minha consagração'
    : status.nextDay === 33
      ? 'Ir para o dia da consagração'
      : status.nextDay
        ? `Continuar dia ${status.nextDay}`
        : 'Ver minha preparação';

  const onContinue = () => {
    if (status.isComplete) {
      router.push('/ato-consagracao');
      return;
    }
    if (status.nextDay) {
      router.push({
        pathname: '/preparacao/[dia]',
        params: { dia: String(status.nextDay) },
      });
    } else {
      router.push('/preparacao');
    }
  };

  return (
    <Screen
      eyebrow="Sua caminhada"
      title="Meu progresso"
      subtitle="Cada dia concluído é um passo na confiança e no amor a Deus."
    >
      <ParchmentCard>
        <View style={styles.topRow}>
          <ProgressRing progress={progress} size={92} tone="light" />
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={styles.eyebrow}>Preparação</Text>
            <Text style={styles.progressTitle}>{status.completedCount} de 33 dias</Text>
            <Text style={styles.progressSub}>
              {status.isConsecrated
                ? 'Consagração realizada'
                : status.completedCount === 0
                  ? 'Sua preparação começa no dia 1'
                  : status.completedCount === 33
                    ? 'Todos os dias foram concluídos'
                    : 'Continue de onde parou'}
            </Text>
          </View>
        </View>

        <View style={{ marginTop: 14 }}>
          <ProgressBar progress={progress} tone="light" />
        </View>

        <View style={styles.dateRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.dateLabel}>Início</Text>
            <Text style={styles.dateValue}>{formatLong(plan.startDate)}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.dateLabel}>Consagração</Text>
            <Text style={styles.dateValue}>{formatLong(plan.consecrationDate)}</Text>
          </View>
        </View>

        {isPast && !status.isConsecrated ? (
          <View style={styles.warningBox}>
            <MaterialCommunityIcons name="calendar-alert" size={19} color={colors.goldDeep} />
            <Text style={styles.warningText}>
              A data escolhida já passou. Você pode continuar de onde parou ou escolher
              uma nova data em “Alterar data”.
            </Text>
          </View>
        ) : (
          <Text style={styles.countdown}>
            {status.isConsecrated
              ? `Consagração em ${formatLong(plan.consecrationDate)}.`
              : `${humanDaysUntil(plan.consecrationDate)} para a sua consagração.`}
          </Text>
        )}

        <GoldButton
          label={continueLabel}
          icon={status.isComplete ? 'star-four-points' : 'arrow-right'}
          onPress={onContinue}
          style={{ marginTop: 14 }}
        />
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="Os 33 dias" eyebrow="Toque em um dia para abrir" />
        <View style={styles.statsRow}>
          <Stat value={String(status.completedCount)} label="concluídos" />
          <View style={styles.statDivider} />
          <Stat value={String(daysLeft)} label="restantes" />
          <View style={styles.statDivider} />
          <Stat value={status.nextDay ? String(status.nextDay) : '—'} label="próximo" />
        </View>

        <View style={styles.grid}>
          {days.map((day) => {
            const done = plan.completedDays.includes(day);
            const isNext = status.nextDay === day;
            const isFinal = day === 33;
            return (
              <View key={day} style={styles.gridCellWrap}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Dia ${day}${done ? ', concluído' : ''}`}
                  onPress={() => {
                    tapFeedback();
                    router.push({
                      pathname: '/preparacao/[dia]',
                      params: { dia: String(day) },
                    });
                  }}
                  style={({ pressed }) => [
                    styles.gridCell,
                    done && styles.gridCellDone,
                    isNext && !done && styles.gridCellNext,
                    isFinal && !done && styles.gridCellFinal,
                    { opacity: pressed ? 0.65 : 1 },
                  ]}
                >
                  {done ? (
                    <MaterialCommunityIcons name="check" size={16} color={colors.forest} />
                  ) : (
                    <Text style={[styles.gridNumber, isFinal && { color: colors.goldDeep }]}>
                      {day}
                    </Text>
                  )}
                  {planDateForDay(plan, day) === today && !done ? (
                    <View style={styles.todayDot} />
                  ) : null}
                </Pressable>
              </View>
            );
          })}
        </View>

        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendSwatch, { backgroundColor: colors.gold }]} />
            <Text style={styles.legendText}>Concluído</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendSwatch, styles.legendNext]} />
            <Text style={styles.legendText}>Próximo</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendSwatch, styles.legendFinal]} />
            <Text style={styles.legendText}>Dia 33</Text>
          </View>
        </View>

        <View style={styles.progressActions}>
          <GoldButton
            label="Alterar data"
            variant="secondary"
            small
            onPress={() => router.push('/data')}
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              tapFeedback();
              setConfirmingReset(true);
            }}
            style={({ pressed }) => [
              styles.resetLink,
              { opacity: pressed ? 0.55 : 1 },
            ]}
          >
            <Text style={styles.resetText}>Recomeçar</Text>
          </Pressable>
        </View>

        {confirmingReset ? (
          <View style={styles.confirmBox}>
            <Text style={styles.confirmTitle}>Apagar esta caminhada?</Text>
            <Text style={styles.confirmText}>
              A data e todos os dias concluídos serão removidos deste dispositivo. Esta
              ação não pode ser desfeita.
            </Text>
            <View style={{ marginTop: 12, gap: 8 }}>
              <GoldButton
                label="Sim, apagar minha caminhada"
                variant="secondary"
                small
                onPress={() => {
                  resetPlan();
                  setConfirmingReset(false);
                  successFeedback();
                }}
              />
              <Pressable
                accessibilityRole="button"
                onPress={() => setConfirmingReset(false)}
                style={({ pressed }) => [
                  styles.cancelLink,
                  { opacity: pressed ? 0.55 : 1 },
                ]}
              >
                <Text style={styles.cancelText}>Cancelar</Text>
              </Pressable>
            </View>
          </View>
        ) : null}
      </ParchmentCard>

      {status.isConsecrated ? (
        <ParchmentCard>
          <View style={styles.doneHeader}>
            <View style={styles.doneIcon}>
              <MaterialCommunityIcons name="star-four-points" size={22} color={colors.forest} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.doneTitle}>Sua consagração foi registrada</Text>
              <Text style={styles.doneText}>
                Que este dia seja lembrado como um novo começo. Renove a entrega todos
                os dias e procure viver as virtudes de São José.
              </Text>
            </View>
          </View>
          <View style={{ marginTop: 14, gap: 9 }}>
            <GoldButton
              label="Rever o Ato de Consagração"
              icon="script-text-outline"
              onPress={() => router.push('/ato-consagracao')}
            />
            <GoldButton
              label="Renovação diária"
              variant="secondary"
              onPress={() => router.push('/oracoes/renovacao')}
            />
          </View>
        </ParchmentCard>
      ) : null}

      <ParchmentCard>
        <SectionTitle title="Seus dados" eyebrow="Privacidade" />
        <SmallText style={{ marginTop: 10 }}>
          A data e o progresso ficam salvos apenas neste dispositivo. O aplicativo não
          pede cadastro e não envia suas informações para servidores. Se você
          desinstalar o aplicativo, os dados serão apagados.
        </SmallText>
      </ParchmentCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  emptyIcon: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: 'rgba(201,164,92,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  emptyTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 22,
    lineHeight: 27,
    color: colors.ink,
    textAlign: 'center',
    marginTop: 14,
  },
  emptyText: {
    fontFamily: fonts.body,
    fontSize: 15.3,
    lineHeight: 22,
    color: colors.inkSoft,
    textAlign: 'center',
    marginTop: 7,
    maxWidth: 430,
    alignSelf: 'center',
  },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  eyebrow: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.4,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  progressTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 22,
    lineHeight: 26,
    color: colors.ink,
  },
  progressSub: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.inkSoft,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(148,112,47,0.17)',
  },
  dateLabel: {
    fontFamily: fonts.display,
    fontSize: 8,
    letterSpacing: 1,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  dateValue: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 19,
    color: colors.ink,
    marginTop: 1,
  },
  countdown: {
    fontFamily: fonts.bodyItalic,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.inkMuted,
    marginTop: 11,
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: 'rgba(201,164,92,0.11)',
    borderRadius: 10,
    padding: 10,
    marginTop: 12,
  },
  warningText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 13.2,
    lineHeight: 19,
    color: colors.inkSoft,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 11,
    paddingVertical: 9,
    borderRadius: 11,
    backgroundColor: 'rgba(201,164,92,0.08)',
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: {
    fontFamily: fonts.displayBold,
    fontSize: 20,
    lineHeight: 24,
    color: colors.ink,
  },
  statLabel: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    lineHeight: 15,
    color: colors.inkMuted,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: 'rgba(148,112,47,0.20)',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
  },
  gridCellWrap: { width: '14.2857%', padding: 3 },
  gridCell: {
    aspectRatio: 1,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.22)',
    backgroundColor: 'rgba(201,164,92,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridCellDone: { backgroundColor: colors.gold, borderColor: colors.goldDeep },
  gridCellNext: { borderColor: colors.goldDeep, borderWidth: 1.5 },
  gridCellFinal: { backgroundColor: colors.goldPale },
  gridNumber: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: colors.inkSoft,
  },
  todayDot: {
    position: 'absolute',
    bottom: 5,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.goldDeep,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 13,
    marginTop: 8,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendSwatch: {
    width: 11,
    height: 11,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.goldDeep,
  },
  legendNext: { backgroundColor: 'rgba(201,164,92,0.08)' },
  legendFinal: { backgroundColor: colors.goldPale },
  legendText: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    lineHeight: 15,
    color: colors.inkMuted,
  },
  progressActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 14,
  },
  resetLink: { paddingVertical: 8, paddingHorizontal: 6 },
  resetText: {
    fontFamily: fonts.bodyItalic,
    fontSize: 13.5,
    color: colors.inkMuted,
    textDecorationLine: 'underline',
  },
  confirmBox: {
    marginTop: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(140,59,46,0.25)',
    backgroundColor: 'rgba(140,59,46,0.06)',
    padding: 13,
  },
  confirmTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 17,
    lineHeight: 21,
    color: colors.ink,
  },
  confirmText: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 19,
    color: colors.inkSoft,
    marginTop: 4,
  },
  cancelLink: { alignItems: 'center', paddingVertical: 3 },
  cancelText: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1,
    color: colors.goldDeep,
    textTransform: 'uppercase',
    textDecorationLine: 'underline',
  },
  doneHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  doneIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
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
});
