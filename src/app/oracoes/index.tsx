import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { categorias, prayersByCategory } from '@/content/oracoes';
import type { PrayerCategory } from '@/content/types';
import {
  GoldButton,
  ParchmentCard,
  Screen,
  SectionTitle,
  SmallText,
  tapFeedback,
} from '@/components/ui';
import { colors, fonts } from '@/theme';

const categoryIcons: Record<PrayerCategory, ComponentProps<typeof MaterialCommunityIcons>['name']> = {
  fundamentais: 'cross',
  jose: 'flower-tulip-outline',
  ladainha: 'format-list-numbered',
  consagracao: 'hand-heart-outline',
};

export default function OracoesScreen() {
  return (
    <Screen
      eyebrow="Rezar com confiança"
      title="Orações a São José"
      subtitle="Orações fundamentais, súplicas tradicionais, ladainha e atos de entrega."
    >
      <ParchmentCard>
        <SectionTitle title="A oração que nos une" eyebrow="Falar com Deus" />
        <SmallText style={{ marginTop: 10 }}>
          Rezar não é apenas recitar palavras. É abrir o coração a Deus, escutar a sua
          Palavra e deixar que ela transforme a vida. São José nos ensina o silêncio
          atento e a obediência que se torna oração.
        </SmallText>
      </ParchmentCard>

      {categorias.map((categoria) => {
        const items = prayersByCategory(categoria.id);
        if (items.length === 0) return null;
        return (
          <View key={categoria.id} style={{ gap: 10 }}>
            <View style={{ marginTop: 8 }}>
              <SectionTitle
                title={categoria.titulo}
                eyebrow={categoria.descricao}
                tone="dark"
                align="center"
                divider={false}
              />
            </View>
            {items.map((prayer) => (
              <ParchmentCard key={prayer.id} noPadding>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Abrir ${prayer.titulo}`}
                  onPress={() => {
                    tapFeedback();
                    router.push({
                      pathname: '/oracoes/[id]',
                      params: { id: prayer.id },
                    });
                  }}
                  style={({ pressed }) => [
                    styles.prayerRow,
                    { opacity: pressed ? 0.72 : 1 },
                  ]}
                >
                  <View style={styles.prayerIcon}>
                    <MaterialCommunityIcons
                      name={categoryIcons[prayer.categoria]}
                      size={20}
                      color={colors.goldDeep}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.prayerTitle}>{prayer.titulo}</Text>
                    <Text style={styles.prayerSummary}>{prayer.resumo}</Text>
                  </View>
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={22}
                    color={colors.goldDeep}
                  />
                </Pressable>
              </ParchmentCard>
            ))}
          </View>
        );
      })}

      <ParchmentCard>
        <Text style={styles.ctaTitulo}>Reze no seu ritmo</Text>
        <Text style={styles.ctaTexto}>
          As orações podem ser rezadas em voz alta ou em silêncio, sozinho ou em família.
          Não se preocupe com as palavras perfeitas: Deus escuta o coração.
        </Text>
        <View style={{ marginTop: 14, gap: 10 }}>
          <GoldButton
            label="Ver o Ato de Consagração"
            icon="script-text-outline"
            onPress={() => router.push('/ato-consagracao')}
          />
          <GoldButton
            label="Voltar ao início"
            variant="secondary"
            onPress={() => router.push('/')}
          />
        </View>
      </ParchmentCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  prayerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  prayerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.28)',
    backgroundColor: 'rgba(201,164,92,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  prayerTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 18.5,
    lineHeight: 22,
    color: colors.ink,
  },
  prayerSummary: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 18.5,
    color: colors.inkSoft,
    marginTop: 1,
  },
  ctaTitulo: {
    fontFamily: fonts.bodySemibold,
    fontSize: 21,
    lineHeight: 25,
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
