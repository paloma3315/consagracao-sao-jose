import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { categorias, getPrayer } from '@/content/oracoes';
import { FleurDeLis } from '@/components/ornaments';
import {
  GoldButton,
  ParchmentCard,
  Screen,
  SectionTitle,
  SourceNote,
} from '@/components/ui';
import { colors, fonts } from '@/theme';

export default function PrayerScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const prayer = getPrayer(params.id ?? '');
  const category = categorias.find((item) => item.id === prayer?.categoria);

  if (!prayer) {
    return (
      <Screen eyebrow="Orações" title="Oração não encontrada">
        <ParchmentCard>
          <Text style={styles.body}>
            Não encontramos esta oração. Volte à lista e escolha uma das opções
            disponíveis.
          </Text>
          <GoldButton
            label="Voltar às orações"
            onPress={() => router.replace('/oracoes')}
            style={{ marginTop: 14 }}
          />
        </ParchmentCard>
      </Screen>
    );
  }

  const isLitany = Boolean(prayer.ladainha?.length);

  return (
    <Screen
      eyebrow={category?.titulo ?? 'Oração'}
      title={prayer.titulo}
      subtitle={prayer.resumo}
    >
      <ParchmentCard>
        <View style={styles.topOrnament}>
          <FleurDeLis size={20} />
          <Text style={styles.topLabel}>{category?.titulo ?? 'Oração'}</Text>
          <FleurDeLis size={20} />
        </View>

        {isLitany ? (
          <View style={{ marginTop: 12 }}>
            {prayer.texto.map((paragraph, index) => (
              <Text key={`intro-${index}`} style={styles.litanyIntro}>
                {paragraph}
              </Text>
            ))}
            <View style={styles.litanyHeading}>
              <View style={styles.litanyRule} />
              <Text style={styles.litanyHeadingText}>Invocações</Text>
              <View style={styles.litanyRule} />
            </View>
            {prayer.ladainha?.map((invocation) => (
              <View key={invocation} style={styles.litanyRow}>
                <Text style={styles.invocation}>{invocation}</Text>
                <Text style={styles.response}>{prayer.resposta}</Text>
              </View>
            ))}
            <View style={styles.litanyConclusion}>
              {prayer.conclusao?.map((paragraph) => (
                <Text key={paragraph} style={styles.conclusionText}>
                  {paragraph}
                </Text>
              ))}
            </View>
          </View>
        ) : (
          <View style={{ marginTop: 14 }}>
            {prayer.texto.map((paragraph, index) => (
              <Text key={`text-${index}`} selectable style={styles.prayerText}>
                {paragraph}
              </Text>
            ))}
          </View>
        )}

        {prayer.nota ? (
          <View style={styles.noteBox}>
            <MaterialCommunityIcons
              name="information-outline"
              size={17}
              color={colors.goldDeep}
            />
            <Text style={styles.noteText}>{prayer.nota}</Text>
          </View>
        ) : null}

        {prayer.fonte ? (
          <View style={{ marginTop: 14 }}>
            <SourceNote>{prayer.fonte}</SourceNote>
          </View>
        ) : null}
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="Reze com o coração" eyebrow="Mais do que palavras" />
        <Text style={styles.body}>
          Se possível, faça silêncio, respire com calma e coloque diante de Deus as suas
          intenções. A oração não é uma técnica para obter resultados: é encontro, escuta
          e entrega.
        </Text>
        <View style={{ marginTop: 14, gap: 10 }}>
          <GoldButton
            label="Ver todas as orações"
            variant="secondary"
            onPress={() => router.push('/oracoes')}
          />
          {prayer.categoria === 'consagracao' ? (
            <GoldButton
              label="Ir para o Ato de Consagração"
              icon="script-text-outline"
              onPress={() => router.push('/ato-consagracao')}
            />
          ) : null}
        </View>
      </ParchmentCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topOrnament: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 11,
    paddingBottom: 4,
  },
  topLabel: {
    fontFamily: fonts.display,
    fontSize: 9,
    letterSpacing: 1.5,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  prayerText: {
    fontFamily: fonts.body,
    fontSize: 18,
    lineHeight: 29,
    color: colors.ink,
    marginBottom: 13,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.ink,
  },
  litanyIntro: {
    fontFamily: fonts.body,
    fontSize: 16.5,
    lineHeight: 25,
    color: colors.ink,
    textAlign: 'center',
    marginBottom: 3,
  },
  litanyHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 16,
    marginBottom: 8,
  },
  litanyRule: { flex: 1, height: 1, backgroundColor: 'rgba(148,112,47,0.28)' },
  litanyHeadingText: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.4,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  litanyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 4.5,
  },
  invocation: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
  },
  response: {
    fontFamily: fonts.bodyItalic,
    fontSize: 14.5,
    lineHeight: 22,
    color: colors.goldDeep,
    textAlign: 'right',
  },
  litanyConclusion: {
    marginTop: 16,
    gap: 9,
    borderTopWidth: 1,
    borderTopColor: 'rgba(148,112,47,0.22)',
    paddingTop: 14,
  },
  conclusionText: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.ink,
  },
  noteBox: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
    backgroundColor: 'rgba(201,164,92,0.10)',
    borderRadius: 11,
    padding: 11,
    marginTop: 10,
  },
  noteText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 19,
    color: colors.inkSoft,
  },
});
