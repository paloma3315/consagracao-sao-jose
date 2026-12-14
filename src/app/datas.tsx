import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { datasJose } from '@/content/datas';
import type { Feast } from '@/content/types';
import {
  GoldButton,
  ParchmentCard,
  Screen,
  SectionTitle,
  SmallText,
  SourceNote,
} from '@/components/ui';
import {
  dayOfMonth,
  diffDays,
  formatShortWithYear,
  fromKey,
  MONTHS_SHORT,
  monthOf,
  nextHolyFamily,
  nextOccurrence,
  todayKey,
  weekdayOf,
  yearOf,
} from '@/lib/dates';
import { colors, fonts } from '@/theme';

function nextDay19() {
  const today = todayKey();
  const month = monthOf(today);
  const year = yearOf(today);
  if (dayOfMonth(today) <= 19) {
    return `${year}-${String(month).padStart(2, '0')}-19`;
  }
  const next = fromKey(`${year}-${String(month).padStart(2, '0')}-19`);
  next.setMonth(next.getMonth() + 1);
  return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-19`;
}

function nextWednesday() {
  const today = todayKey();
  const delta = (3 - weekdayOf(today) + 7) % 7;
  const date = fromKey(today);
  date.setDate(date.getDate() + delta);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function upcomingFor(feast: Feast): string | null {
  switch (feast.id) {
    case '19-marco':
      return nextOccurrence(3, 19);
    case '1-maio':
      return nextOccurrence(5, 1);
    case '23-janeiro':
      return nextOccurrence(1, 23);
    case 'sagrada-familia':
      return nextHolyFamily();
    case 'dia-19':
      return nextDay19();
    case 'quartas':
      return nextWednesday();
    case 'marco':
      return null;
    case '8-dezembro-1870':
      return nextOccurrence(12, 8);
    default:
      return null;
  }
}

function upcomingLabel(key: string) {
  const days = diffDays(todayKey(), key);
  if (days === 0) return 'É hoje';
  if (days === 1) return 'Amanhã';
  return `Próxima: ${formatShortWithYear(key)}`;
}

function DateBadge({ feast, upcoming }: { feast: Feast; upcoming: string | null }) {
  if (feast.id === 'quartas' || feast.id === 'dia-19' || feast.id === 'marco') {
    return (
      <View style={styles.dateBadge}>
        <MaterialCommunityIcons
          name={feast.id === 'quartas' ? 'calendar-week' : 'calendar-heart'}
          size={24}
          color={colors.goldDeep}
        />
      </View>
    );
  }
  if (feast.movel) {
    return (
      <View style={styles.dateBadge}>
        <MaterialCommunityIcons name="calendar-star" size={24} color={colors.goldDeep} />
      </View>
    );
  }
  if (!upcoming) {
    return (
      <View style={styles.dateBadge}>
        <MaterialCommunityIcons name="calendar" size={24} color={colors.goldDeep} />
      </View>
    );
  }
  return (
    <View style={styles.dateBadge}>
      <Text style={styles.dateMonth}>
        {MONTHS_SHORT[monthOf(upcoming) - 1].toUpperCase()}
      </Text>
      <Text style={styles.dateDay}>{dayOfMonth(upcoming)}</Text>
    </View>
  );
}

export default function DatasScreen() {
  return (
    <Screen
      eyebrow="O ano dedicado ao santo"
      title="Datas dedicadas a São José"
      subtitle="Solenidades, festas e devoções que ajudam a manter viva a memória do guardião do Redentor."
    >
      <ParchmentCard>
        <SectionTitle title="Um calendário de devoção" eyebrow="Celebrar e recordar" />
        <SmallText style={{ marginTop: 10 }}>
          A Igreja celebra São José de modo especial em 19 de março e em 1º de maio. Ao
          longo do ano, outras datas e costumes ajudam os fiéis a recorrer à sua
          intercessão. As datas de devoção não são dias de preceito; consulte sempre o
          calendário litúrgico da sua diocese.
        </SmallText>
      </ParchmentCard>

      <View style={{ gap: 12 }}>
        {datasJose.map((feast) => {
          const upcoming = upcomingFor(feast);
          return (
            <ParchmentCard key={feast.id}>
              <View style={{ flexDirection: 'row', gap: 13, alignItems: 'flex-start' }}>
                <DateBadge feast={feast} upcoming={upcoming} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.tipo}>{feast.tipo}</Text>
                  <Text style={styles.titulo}>{feast.titulo}</Text>
                  <Text style={styles.data}>{feast.data}</Text>
                  {upcoming ? (
                    <Text style={styles.proxima}>{upcomingLabel(upcoming)}</Text>
                  ) : null}
                  <Text style={styles.descricao}>{feast.descricao}</Text>
                  {feast.dica ? (
                    <View style={styles.dicaBox}>
                      <MaterialCommunityIcons
                        name="flower-tulip-outline"
                        size={15}
                        color={colors.goldDeep}
                      />
                      <Text style={styles.dicaTexto}>{feast.dica}</Text>
                    </View>
                  ) : null}
                  {feast.nota ? <Text style={styles.nota}>{feast.nota}</Text> : null}
                </View>
              </View>
            </ParchmentCard>
          );
        })}
      </View>

      <ParchmentCard>
        <Text style={styles.ctaTitulo}>Escolha sua data especial</Text>
        <Text style={styles.ctaTexto}>
          Se desejar concluir os 33 dias em uma festa de São José, o aplicativo calcula
          o início da preparação para você.
        </Text>
        <GoldButton
          label="Escolher minha data"
          icon="calendar-check-outline"
          onPress={() => router.push('/data')}
          style={{ marginTop: 14 }}
        />
      </ParchmentCard>

      <SourceNote>
        As datas litúrgicas seguem o Calendário Romano Geral; celebrações particulares
        podem variar conforme a diocese ou a família religiosa. A memória de São José
        Operário é celebrada em 1º de maio; a Solenidade de São José, em 19 de março.
      </SourceNote>
    </Screen>
  );
}

const styles = StyleSheet.create({
  dateBadge: {
    width: 58,
    minHeight: 62,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.30)',
    backgroundColor: 'rgba(201,164,92,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
  },
  dateMonth: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1,
    color: colors.goldDeep,
  },
  dateDay: {
    fontFamily: fonts.displayBold,
    fontSize: 23,
    lineHeight: 26,
    color: colors.ink,
  },
  tipo: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.15,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  titulo: {
    fontFamily: fonts.bodySemibold,
    fontSize: 19,
    lineHeight: 23,
    color: colors.ink,
    marginTop: 2,
  },
  data: {
    fontFamily: fonts.bodyItalic,
    fontSize: 14,
    lineHeight: 19,
    color: colors.goldDeep,
    marginTop: 2,
  },
  proxima: {
    fontFamily: fonts.body,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.inkMuted,
    marginTop: 1,
  },
  descricao: {
    fontFamily: fonts.body,
    fontSize: 14.8,
    lineHeight: 21,
    color: colors.inkSoft,
    marginTop: 8,
  },
  dicaBox: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
    backgroundColor: 'rgba(201,164,92,0.10)',
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
  },
  dicaTexto: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 19,
    color: colors.inkSoft,
  },
  nota: {
    fontFamily: fonts.bodyItalic,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.inkMuted,
    marginTop: 9,
  },
  ctaTitulo: {
    fontFamily: fonts.bodySemibold,
    fontSize: 22,
    lineHeight: 26,
    color: colors.ink,
  },
  ctaTexto: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.inkSoft,
    marginTop: 6,
  },
});
