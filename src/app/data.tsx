import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  GoldButton,
  ParchmentCard,
  Screen,
  SectionTitle,
  SmallText,
  successFeedback,
  tapFeedback,
} from '@/components/ui';
import {
  diffDays,
  formatLong,
  formatRange,
  formatShort,
  getMonthMatrix,
  MONTHS,
  nextDaysFromToday,
  shiftMonth,
  startDateFor,
  suggestedDates,
  todayKey,
  WEEKDAYS_SHORT,
  type DateKey,
} from '@/lib/dates';
import { usePlan } from '@/state/plan-context';
import { colors, fonts } from '@/theme';

function Calendar({
  selected,
  onSelect,
}: {
  selected: DateKey;
  onSelect: (key: DateKey) => void;
}) {
  const today = todayKey();
  const initialDate = new Date(
    Number(selected.slice(0, 4)),
    Number(selected.slice(5, 7)) - 1,
    1,
    12,
  );
  const [view, setView] = useState({
    year: initialDate.getFullYear(),
    monthIndex: initialDate.getMonth(),
  });

  const cells = useMemo(
    () => getMonthMatrix(view.year, view.monthIndex),
    [view.year, view.monthIndex],
  );

  const suggestions = suggestedDates(today);
  const feastKeys = new Set(suggestions.slice(1).map((item) => item.key));
  const currentMonth = new Date();
  const canGoBack =
    view.year > currentMonth.getFullYear() ||
    (view.year === currentMonth.getFullYear() &&
      view.monthIndex > currentMonth.getMonth());

  const goTo = (year: number, monthIndex: number) => setView({ year, monthIndex });

  return (
    <ParchmentCard>
      <View style={styles.calendarHeader}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Mês anterior"
          disabled={!canGoBack}
          onPress={() => {
            const next = shiftMonth(view.year, view.monthIndex, -1);
            goTo(next.year, next.monthIndex);
          }}
          style={({ pressed }) => [
            styles.calendarArrow,
            !canGoBack && { opacity: 0.24 },
            { opacity: pressed && canGoBack ? 0.55 : undefined },
          ]}
        >
          <MaterialCommunityIcons name="chevron-left" size={22} color={colors.goldDeep} />
        </Pressable>
        <View style={{ alignItems: 'center', flex: 1 }}>
          <Text style={styles.calendarMonth}>{MONTHS[view.monthIndex]}</Text>
          <Text style={styles.calendarYear}>{view.year}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Próximo mês"
          onPress={() => {
            const next = shiftMonth(view.year, view.monthIndex, 1);
            goTo(next.year, next.monthIndex);
          }}
          style={({ pressed }) => [
            styles.calendarArrow,
            { opacity: pressed ? 0.55 : 1 },
          ]}
        >
          <MaterialCommunityIcons name="chevron-right" size={22} color={colors.goldDeep} />
        </Pressable>
      </View>

      <View style={styles.weekHeader}>
        {WEEKDAYS_SHORT.map((day, index) => (
          <View key={`${day}-${index}`} style={styles.weekCell}>
            <Text style={styles.weekText}>{day}</Text>
          </View>
        ))}
      </View>

      <View style={styles.monthGrid}>
        {cells.map((cell, index) => {
          if (!cell.key) {
            return <View key={`empty-${index}`} style={styles.dayCellWrap} />;
          }
          const key = cell.key;
          const isSelected = key === selected;
          const isToday = key === today;
          const isPast = key < today;
          const hasFeast = feastKeys.has(key);
          return (
            <View key={key} style={styles.dayCellWrap}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={formatLong(key)}
                accessibilityState={{ selected: isSelected, disabled: isPast }}
                onPress={() => {
                  if (isPast) return;
                  tapFeedback();
                  onSelect(key);
                }}
                style={({ pressed }) => [
                  styles.dayCell,
                  isToday && !isSelected && styles.dayCellToday,
                  isSelected && styles.dayCellSelected,
                  isPast && styles.dayCellPast,
                  { opacity: pressed && !isPast ? 0.65 : 1 },
                ]}
              >
                <Text
                  style={[
                    styles.dayNumber,
                    isToday && !isSelected && { color: colors.goldDeep },
                    isSelected && { color: colors.forest, fontFamily: fonts.displayBold },
                    isPast && { color: colors.inkMuted },
                  ]}
                >
                  {cell.day}
                </Text>
                {hasFeast ? (
                  <View
                    style={[
                      styles.feastDot,
                      isSelected && { backgroundColor: colors.forest },
                    ]}
                  />
                ) : null}
              </Pressable>
            </View>
          );
        })}
      </View>

      <View style={styles.calendarFooter}>
        <View style={styles.legendItem}>
          <View style={styles.legendDot} />
          <Text style={styles.legendText}>Festa de São José</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            const todayDate = new Date();
            goTo(todayDate.getFullYear(), todayDate.getMonth());
            if (selected < today) onSelect(today);
          }}
          hitSlop={8}
          style={({ pressed }) => [{ opacity: pressed ? 0.55 : 1 }]}
        >
          <Text style={styles.todayLink}>Ir para hoje</Text>
        </Pressable>
      </View>
    </ParchmentCard>
  );
}

export default function DataScreen() {
  const { plan, createPlan } = usePlan();
  const today = todayKey();
  const defaultDate = useMemo(() => {
    if (plan && plan.consecrationDate >= today) return plan.consecrationDate;
    const suggestions = suggestedDates(today);
    return suggestions[1]?.key ?? nextDaysFromToday(32);
  }, [plan, today]);
  const [selected, setSelected] = useState<DateKey>(defaultDate);

  const start = startDateFor(selected);
  const daysToStart = diffDays(today, start);
  const tooClose = daysToStart < 0;
  const suggestions = suggestedDates(today);

  const confirm = () => {
    createPlan(selected);
    successFeedback();
    router.push('/progresso');
  };

  return (
    <Screen
      eyebrow="Defina o seu dia"
      title="Escolha a data da consagração"
      subtitle="O aplicativo calcula automaticamente o início dos 33 dias de preparação."
    >
      <ParchmentCard>
        <SectionTitle title="Um dia para entregar" eyebrow="O 33º dia é a sua consagração" />
        <SmallText style={{ marginTop: 10 }}>
          Escolha uma data com pelo menos 33 dias de distância. Se preferir, comece hoje:
          o aplicativo marca a sua consagração para daqui a 33 dias. Você pode alterar a
          data depois, sem perder os dias já concluídos.
        </SmallText>
        <View style={styles.quickRow}>
          {suggestions.map((suggestion) => (
            <Pressable
              key={suggestion.key}
              accessibilityRole="button"
              onPress={() => {
                tapFeedback();
                setSelected(suggestion.key);
              }}
              style={({ pressed }) => [
                styles.quickChip,
                selected === suggestion.key && styles.quickChipSelected,
                { opacity: pressed ? 0.65 : 1 },
              ]}
            >
              <Text
                style={[
                  styles.quickChipTitle,
                  selected === suggestion.key && styles.quickChipTitleSelected,
                ]}
              >
                {suggestion.title}
              </Text>
              <Text style={styles.quickChipDate}>{formatShort(suggestion.key)}</Text>
            </Pressable>
          ))}
        </View>
      </ParchmentCard>

      <Calendar key={selected.slice(0, 7)} selected={selected} onSelect={setSelected} />

      <ParchmentCard>
        <View style={styles.summaryTop}>
          <View style={styles.summaryIcon}>
            <MaterialCommunityIcons name="calendar-heart" size={23} color={colors.goldDeep} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.summaryEyebrow}>Sua caminhada</Text>
            <Text style={styles.summaryTitle}>{formatRange(start, selected)}</Text>
          </View>
        </View>

        <View style={styles.summaryGrid}>
          <View style={styles.summaryCell}>
            <Text style={styles.summaryCellLabel}>Início</Text>
            <Text style={styles.summaryCellValue}>{formatLong(start)}</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryCell}>
            <Text style={styles.summaryCellLabel}>Consagração</Text>
            <Text style={styles.summaryCellValue}>{formatLong(selected)}</Text>
          </View>
        </View>

        <Text style={styles.summaryBody}>
          33 dias de preparação. O primeiro dia é {formatLong(start)} e o 33º dia é a
          própria data da consagração.
        </Text>

        {tooClose ? (
          <View style={styles.warningBox}>
            <MaterialCommunityIcons name="alert-outline" size={18} color={colors.goldDeep} />
            <Text style={styles.warningText}>
              A data escolhida está a menos de 33 dias. Você pode começar hoje e seguir
              no seu ritmo, unindo algum dia se necessário. Se preferir o percurso
              completo, escolha uma data mais adiante.
            </Text>
          </View>
        ) : null}

        {plan ? (
          <Text style={styles.keepNote}>
            Ao confirmar, a nova data substitui a anterior. Os dias já concluídos serão
            mantidos.
          </Text>
        ) : null}

        <GoldButton
          label={plan ? 'Atualizar minha data' : 'Confirmar esta data'}
          icon="calendar-check-outline"
          onPress={confirm}
          style={{ marginTop: 15 }}
        />

        <Pressable
          accessibilityRole="link"
          onPress={() => router.push('/datas')}
          hitSlop={8}
          style={({ pressed }) => [
            styles.secondaryLink,
            { opacity: pressed ? 0.55 : 1 },
          ]}
        >
          <Text style={styles.secondaryLinkText}>Ver as datas dedicadas a São José</Text>
        </Pressable>
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="Como escolher" eyebrow="Liberdade e sentido" />
        <SmallText style={{ marginTop: 9 }}>
          A consagração pode ser feita em qualquer época do ano. Muitas pessoas escolhem
          uma festa de São José para que o dia 33 coincida com a celebração. Outras
          escolhem uma data pessoal, como um aniversário ou um recomeço. O importante é
          que a data ajude você a viver bem o caminho.
        </SmallText>
        <View style={styles.noteRow}>
          <MaterialCommunityIcons name="flower-tulip-outline" size={16} color={colors.goldDeep} />
          <Text style={styles.noteText}>
            Datas sugeridas: 19 de março (Solenidade de São José) e 1º de maio (São José
            Operário).
          </Text>
        </View>
      </ParchmentCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  quickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 13 },
  quickChip: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.24)',
    backgroundColor: 'rgba(201,164,92,0.07)',
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  quickChipSelected: {
    backgroundColor: colors.goldPale,
    borderColor: colors.goldDeep,
  },
  quickChipTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 13,
    lineHeight: 17,
    color: colors.ink,
  },
  quickChipTitleSelected: { color: colors.forest },
  quickChipDate: {
    fontFamily: fonts.bodyItalic,
    fontSize: 11.5,
    lineHeight: 15,
    color: colors.inkMuted,
  },
  calendarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  calendarArrow: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.24)',
    backgroundColor: 'rgba(201,164,92,0.07)',
  },
  calendarMonth: {
    fontFamily: fonts.display,
    fontSize: 18,
    letterSpacing: 0.7,
    color: colors.ink,
    textTransform: 'capitalize',
  },
  calendarYear: {
    fontFamily: fonts.body,
    fontSize: 12.5,
    color: colors.inkMuted,
    marginTop: -1,
  },
  weekHeader: {
    flexDirection: 'row',
    marginBottom: 4,
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
  },
  weekCell: { width: '14.2857%', alignItems: 'center', paddingVertical: 4 },
  weekText: {
    fontFamily: fonts.display,
    fontSize: 9,
    letterSpacing: 0.7,
    color: colors.goldDeep,
  },
  monthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
  },
  dayCellWrap: { width: '14.2857%', padding: 2 },
  dayCell: {
    aspectRatio: 1,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  dayCellToday: {
    borderColor: 'rgba(148,112,47,0.50)',
  },
  dayCellSelected: {
    backgroundColor: colors.gold,
    borderColor: colors.goldDeep,
  },
  dayCellPast: { opacity: 0.32 },
  dayNumber: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.ink,
  },
  feastDot: {
    position: 'absolute',
    bottom: 4,
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.goldDeep,
  },
  calendarFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 7,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(148,112,47,0.16)',
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.goldDeep,
  },
  legendText: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    color: colors.inkMuted,
  },
  todayLink: {
    fontFamily: fonts.display,
    fontSize: 8,
    letterSpacing: 1,
    color: colors.goldDeep,
    textTransform: 'uppercase',
    textDecorationLine: 'underline',
  },
  summaryTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  summaryIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.28)',
    backgroundColor: 'rgba(201,164,92,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryEyebrow: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.4,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  summaryTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 19,
    lineHeight: 24,
    color: colors.ink,
  },
  summaryGrid: { flexDirection: 'row', marginTop: 15, gap: 10 },
  summaryCell: { flex: 1 },
  summaryDivider: { width: 1, backgroundColor: 'rgba(148,112,47,0.20)' },
  summaryCellLabel: {
    fontFamily: fonts.display,
    fontSize: 8,
    letterSpacing: 1.1,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  summaryCellValue: {
    fontFamily: fonts.body,
    fontSize: 14.5,
    lineHeight: 20,
    color: colors.ink,
    marginTop: 2,
  },
  summaryBody: {
    fontFamily: fonts.body,
    fontSize: 14.5,
    lineHeight: 21,
    color: colors.inkSoft,
    marginTop: 12,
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
  keepNote: {
    fontFamily: fonts.bodyItalic,
    fontSize: 13,
    lineHeight: 18,
    color: colors.inkMuted,
    marginTop: 11,
  },
  secondaryLink: { alignItems: 'center', marginTop: 12 },
  secondaryLinkText: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.05,
    color: colors.goldDeep,
    textTransform: 'uppercase',
    textDecorationLine: 'underline',
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(148,112,47,0.16)',
  },
  noteText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 13.2,
    lineHeight: 19,
    color: colors.inkSoft,
  },
});
