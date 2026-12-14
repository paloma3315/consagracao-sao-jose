import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import type { PlanStatus } from '@/state/plan-context';
import {
  ArtFrame,
  BodyText,
  GoldButton,
  ParchmentCard,
  Pill,
  Screen,
  SectionTitle,
  SmallText,
  SourceNote,
  StepNumber,
} from '@/components/ui';
import { formatLong } from '@/lib/dates';
import { getPlanStatus, usePlan } from '@/state/plan-context';
import { colors, fonts } from '@/theme';

const reni = require('../../assets/art/sao-jose-guido-reni.jpg');

function PlanDayCard({ date, status }: { date: string; status: PlanStatus }) {
  return (
    <ParchmentCard>
      <View style={styles.planRow}>
        <View style={styles.planIcon}>
          <MaterialCommunityIcons name="calendar-star" size={24} color={colors.forest} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.planEyebrow}>Sua data</Text>
          <Text style={styles.planDate}>{formatLong(date)}</Text>
          <Text style={styles.planSub}>
            {status.isConsecrated
              ? 'Consagração registrada neste aplicativo.'
              : status.daysToConsecration === 0
                ? 'É hoje. Que este dia seja de graça e alegria.'
                : status.daysToConsecration !== null && status.daysToConsecration > 0
                  ? `Faltam ${status.daysToConsecration} dias.`
                  : 'A data passou. Você pode continuar a preparação ou escolher uma nova data.'}
          </Text>
        </View>
        {status.isConsecrated ? <Pill>Realizada</Pill> : null}
      </View>
    </ParchmentCard>
  );
}

export default function DiaConsagracaoScreen() {
  const { plan } = usePlan();
  const status = getPlanStatus(plan);

  return (
    <Screen
      eyebrow="O dia 33"
      title="Dia da Consagração"
      subtitle="Um dia de silêncio, gratidão e entrega. Prepare o coração para este momento."
    >
      <ArtFrame
        source={reni}
        height={310}
        arch
        caption="Guido Reni · c. 1635-1640"
      />

      {plan ? (
        <PlanDayCard date={plan.consecrationDate} status={status} />
      ) : (
        <ParchmentCard>
          <Text style={styles.noPlanTitle}>Escolha a data da sua consagração</Text>
          <SmallText style={{ marginTop: 6 }}>
            O aplicativo calcula os 33 dias e acompanha você até este momento. Você também
            pode ler as orientações abaixo sem ter uma data marcada.
          </SmallText>
          <GoldButton
            label="Escolher minha data"
            icon="calendar-check-outline"
            onPress={() => router.push('/data')}
            style={{ marginTop: 13 }}
          />
        </ParchmentCard>
      )}

      <ParchmentCard>
        <SectionTitle title="Antes da entrega" eyebrow="Preparar o coração" />
        <BodyText style={{ marginTop: 11 }}>
          O dia da consagração não é um dia de espetáculo, mas de encontro. Reserve tempo
          para o silêncio, examine a sua vida com sinceridade e procure o sacramento da
          Reconciliação, se possível. A entrega precisa de um coração reconciliado com
          Deus e com os irmãos.
        </BodyText>
        <View style={{ marginTop: 13, gap: 10 }}>
          <View style={styles.bulletRow}>
            <MaterialCommunityIcons name="check-circle-outline" size={18} color={colors.goldDeep} />
            <Text style={styles.bulletText}>Reserve alguns minutos de silêncio.</Text>
          </View>
          <View style={styles.bulletRow}>
            <MaterialCommunityIcons name="check-circle-outline" size={18} color={colors.goldDeep} />
            <Text style={styles.bulletText}>Faça uma boa confissão, se possível.</Text>
          </View>
          <View style={styles.bulletRow}>
            <MaterialCommunityIcons name="check-circle-outline" size={18} color={colors.goldDeep} />
            <Text style={styles.bulletText}>
              Releia o Ato de Consagração com calma e reflita sobre o seu significado.
            </Text>
          </View>
          <View style={styles.bulletRow}>
            <MaterialCommunityIcons name="check-circle-outline" size={18} color={colors.goldDeep} />
            <Text style={styles.bulletText}>
              Reze uma Ave-Maria e peça a intercessão de Nossa Senhora.
            </Text>
          </View>
        </View>
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="A celebração" eyebrow="Em comunhão com a Igreja" />
        <View style={{ marginTop: 13, gap: 14 }}>
          <View style={styles.stepRow}>
            <StepNumber number={1} />
            <View style={{ flex: 1 }}>
              <Text style={styles.stepTitle}>Participe da Santa Missa</Text>
              <Text style={styles.stepText}>
                Se possível, receba a Eucaristia em estado de graça. Ofereça este momento
                a Deus, pelas mãos de São José. A Eucaristia é o centro da vida cristã.
              </Text>
            </View>
          </View>
          <View style={styles.stepRow}>
            <StepNumber number={2} />
            <View style={{ flex: 1 }}>
              <Text style={styles.stepTitle}>Escolha um lugar tranquilo</Text>
              <Text style={styles.stepText}>
                Diante de uma imagem de São José, acenda uma vela, se desejar, e faça
                silêncio. Leia o Ato de Consagração devagar, com atenção e fé.
              </Text>
            </View>
          </View>
          <View style={styles.stepRow}>
            <StepNumber number={3} />
            <View style={{ flex: 1 }}>
              <Text style={styles.stepTitle}>Faça a sua entrega</Text>
              <Text style={styles.stepText}>
                Reze o Ato de Consagração, assine e guarde o registro, se desejar. A
                assinatura não é uma exigência da Igreja, mas ajuda a recordar o
                compromisso assumido.
              </Text>
            </View>
          </View>
        </View>
        <SourceNote>
          Um sacerdote não é necessário para a validade de uma devoção privada, mas é
          recomendável viver esse momento em comunhão com a Igreja, com a confissão e a
          Eucaristia.
        </SourceNote>
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="Depois da consagração" eyebrow="A entrega continua" />
        <BodyText style={{ marginTop: 11 }}>
          A consagração não termina no dia 33. Ela pede uma resposta cotidiana: rezar,
          trabalhar com honestidade, amar a família, servir aos pobres, participar da
          comunidade e recomeçar sempre que necessário.
        </BodyText>
        <BodyText style={{ marginTop: 11 }}>
          Renove a entrega todos os dias com uma oração breve. Volte às meditações quando
          precisar. Deixe que São José o ensine a viver com humildade, silêncio e
          fidelidade.
        </BodyText>
        <View style={{ marginTop: 14, gap: 10 }}>
          <GoldButton
            label="Rezar o Ato de Consagração"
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

      <ParchmentCard>
        <Text style={styles.quote}>
          “São José, guardião do Redentor e esposo da Virgem Maria, mostrai-vos pai também
          para nós e guiai-nos no caminho da vida.”
        </Text>
        <Text style={styles.quoteSource}>Papa Francisco · Patris Corde</Text>
      </ParchmentCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  planRow: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  planIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  planEyebrow: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.4,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  planDate: {
    fontFamily: fonts.bodySemibold,
    fontSize: 20,
    lineHeight: 24,
    color: colors.ink,
  },
  planSub: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.inkSoft,
    marginTop: 2,
  },
  noPlanTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 21,
    lineHeight: 25,
    color: colors.ink,
  },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 9 },
  bulletText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 15.2,
    lineHeight: 22,
    color: colors.inkSoft,
  },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  stepTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 18.5,
    lineHeight: 22,
    color: colors.ink,
  },
  stepText: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.inkSoft,
    marginTop: 3,
  },
  quote: {
    fontFamily: fonts.bodyItalic,
    fontSize: 18,
    lineHeight: 27,
    color: colors.ink,
    textAlign: 'center',
  },
  quoteSource: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.1,
    color: colors.goldDeep,
    textTransform: 'uppercase',
    textAlign: 'center',
    marginTop: 9,
  },
});
