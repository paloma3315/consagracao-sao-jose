import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { getPrayer } from '@/content/oracoes';
import { FleurDeLis } from '@/components/ornaments';
import {
  ArtFrame,
  GoldButton,
  ParchmentCard,
  Pill,
  Screen,
  SmallText,
  SourceNote,
  successFeedback,
} from '@/components/ui';
import { formatLong } from '@/lib/dates';
import { getPlanStatus, usePlan } from '@/state/plan-context';
import { colors, fonts } from '@/theme';

const murillo = require('../../assets/art/sao-jose-murillo.jpg');
const act = getPrayer('ato-consagracao');

export default function AtoConsagracaoScreen() {
  const { plan, completeDay } = usePlan();
  const status = getPlanStatus(plan);

  if (!act) return null;

  const registered = plan?.completedDays.includes(33) ?? false;

  return (
    <Screen
      eyebrow="Ato de entrega"
      title="Consagração a São José"
      subtitle="O momento de confiar a ele a sua vida, para pertencer mais plenamente a Cristo."
    >
      <ArtFrame
        source={murillo}
        height={330}
        arch
        caption="Murillo · c. 1670"
      />

      <ParchmentCard>
        <View style={styles.topOrnament}>
          <FleurDeLis size={17} />
          <Text style={styles.topLabel}>Ato de Consagração</Text>
          <FleurDeLis size={17} />
        </View>
        <SmallText style={styles.intro}>
          Reze com calma, de preferência após a confissão e a participação na Santa Missa.
          Este texto é uma formulação devocional; a Igreja não exige uma fórmula fixa.
        </SmallText>
        <View style={styles.rule} />
        {act.texto.map((paragraph, index) => (
          <Text
            key={paragraph}
            selectable
            style={[
              styles.actText,
              index === act.texto.length - 1 && styles.actFinal,
            ]}
          >
            {paragraph}
          </Text>
        ))}
        <View style={styles.bottomOrnament}>
          <FleurDeLis size={15} />
          <Text style={styles.bottomText}>São José, rogai por nós.</Text>
        </View>
        <SourceNote>
          Texto devocional composto para este aplicativo. Não é uma fórmula litúrgica
          oficial.
        </SourceNote>
      </ParchmentCard>

      <ParchmentCard>
        {plan ? (
          <>
            <View style={styles.planHeader}>
              <View style={styles.planIcon}>
                <MaterialCommunityIcons
                  name={registered ? 'check' : 'calendar-star'}
                  size={23}
                  color={colors.forest}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.planEyebrow}>
                  {registered ? 'Consagração registrada' : 'Sua data'}
                </Text>
                <Text style={styles.planDate}>{formatLong(plan.consecrationDate)}</Text>
                <Text style={styles.planSub}>
                  {registered
                    ? 'Que a sua entrega continue a frutificar todos os dias.'
                    : status.daysToConsecration === 0
                      ? 'É hoje. Reze com fé e registre a sua consagração.'
                      : status.daysToConsecration !== null && status.daysToConsecration > 0
                        ? `Faltam ${status.daysToConsecration} dias para a data marcada. Você pode rezar o ato quando estiver preparado.`
                        : 'A data marcada passou. Se já rezou, registre a sua consagração.'}
                </Text>
              </View>
              {registered ? <Pill>Realizada</Pill> : null}
            </View>

            {!registered ? (
              <GoldButton
                label="Registrar minha consagração"
                icon="check"
                onPress={() => {
                  successFeedback();
                  completeDay(33);
                }}
                style={{ marginTop: 15 }}
              />
            ) : (
              <View style={{ marginTop: 15, gap: 9 }}>
                <GoldButton
                  label="Rever o dia da consagração"
                  variant="secondary"
                  onPress={() => router.push('/dia-consagracao')}
                />
                <GoldButton
                  label="Ver meu progresso"
                  variant="secondary"
                  onPress={() => router.push('/progresso')}
                />
              </View>
            )}
            <SmallText style={styles.registerNote}>
              O registro é apenas um recurso do aplicativo para ajudá-lo a recordar o
              dia. Ele não substitui a celebração na Igreja nem a vida sacramental.
            </SmallText>
          </>
        ) : (
          <>
            <Text style={styles.planEyebrow}>Sem data marcada</Text>
            <Text style={styles.noPlanTitle}>Prepare o seu dia de entrega</Text>
            <SmallText style={{ marginTop: 6 }}>
              Você pode rezar este ato em qualquer momento. Se desejar percorrer os 33
              dias e guardar o progresso, escolha uma data.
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

      <ParchmentCard>
        <Text style={styles.afterTitle}>Depois da entrega</Text>
        <Text style={styles.afterText}>
          A consagração se torna vida no cotidiano. Renove a entrega com uma oração breve,
          participe dos sacramentos, sirva a sua família e procure viver as virtudes de
          São José. Se cair, recomece com confiança.
        </Text>
        <View style={{ marginTop: 13, gap: 9 }}>
          <GoldButton
            label="Renovação diária"
            icon="hands-pray"
            onPress={() => router.push('/oracoes/renovacao')}
          />
          <GoldButton
            label="Orações a São José"
            variant="secondary"
            onPress={() => router.push('/oracoes')}
          />
        </View>
      </ParchmentCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topOrnament: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  topLabel: {
    fontFamily: fonts.display,
    fontSize: 9,
    letterSpacing: 1.4,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  intro: {
    textAlign: 'center',
    marginTop: 10,
    fontSize: 13.5,
    lineHeight: 19,
  },
  rule: {
    height: 1,
    backgroundColor: 'rgba(148,112,47,0.24)',
    marginVertical: 14,
  },
  actText: {
    fontFamily: fonts.body,
    fontSize: 18,
    lineHeight: 29,
    color: colors.ink,
    marginBottom: 13,
  },
  actFinal: {
    fontFamily: fonts.bodySemibold,
    fontSize: 18.5,
    color: colors.goldDeep,
    textAlign: 'center',
    marginTop: 5,
    marginBottom: 8,
  },
  bottomOrnament: {
    alignItems: 'center',
    gap: 5,
    marginTop: 4,
  },
  bottomText: {
    fontFamily: fonts.bodyItalic,
    fontSize: 15,
    color: colors.goldDeep,
  },
  planHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  planIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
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
  registerNote: {
    marginTop: 10,
    fontSize: 12.5,
    lineHeight: 18,
    textAlign: 'center',
  },
  afterTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 21,
    lineHeight: 25,
    color: colors.ink,
  },
  afterText: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.inkSoft,
    marginTop: 6,
  },
});
