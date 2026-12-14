import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as WebBrowser from 'expo-web-browser';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  creditosArte,
  fontes,
  notaConteudo,
  notaPrivacidade,
} from '@/content/fontes';
import type { Source } from '@/content/types';
import {
  BodyText,
  ParchmentCard,
  Screen,
  SectionTitle,
  SmallText,
  SourceNote,
} from '@/components/ui';
import { colors, fonts } from '@/theme';

const typeLabels: Record<Source['tipo'], string> = {
  magisterio: 'Magistério da Igreja',
  escritura: 'Escritura',
  oracao: 'Oração e liturgia',
  arte: 'Arte sacra',
  estudo: 'Estudo e testemunho',
};

async function openLink(url: string) {
  try {
    await WebBrowser.openBrowserAsync(url);
  } catch {
    try {
      await Linking.openURL(url);
    } catch {
      // Sem ação disponível.
    }
  }
}

export default function FontesScreen() {
  return (
    <Screen
      eyebrow="Transparência e gratidão"
      title="Fontes, créditos e privacidade"
      subtitle="O conteúdo deste aplicativo se apoia na Escritura, no Catecismo e no Magistério da Igreja."
    >
      <ParchmentCard>
        <SectionTitle title="Documentos e referências" eyebrow="De onde vêm os conteúdos" />
        <SmallText style={{ marginTop: 10 }}>
          As meditações foram escritas para este aplicativo, mas sempre em diálogo com a
          fé da Igreja. Sempre que possível, indicamos a fonte para que você possa
          aprofundar e verificar.
        </SmallText>
        <View style={{ marginTop: 15, gap: 12 }}>
          {fontes.map((fonte) => (
            <View key={fonte.id} style={styles.sourceRow}>
              <View style={styles.sourceBullet}>
                <MaterialCommunityIcons
                  name={fonte.tipo === 'escritura' ? 'book-cross' : 'book-open-variant'}
                  size={17}
                  color={colors.goldDeep}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sourceType}>{typeLabels[fonte.tipo]}</Text>
                <Text style={styles.sourceTitle}>{fonte.titulo}</Text>
                <Text style={styles.sourceAuthor}>
                  {fonte.autor}
                  {fonte.ano ? ` · ${fonte.ano}` : ''}
                </Text>
                <Text style={styles.sourceDescription}>{fonte.descricao}</Text>
                {fonte.url ? (
                  <Pressable
                    accessibilityRole="link"
                    onPress={() => openLink(fonte.url as string)}
                    hitSlop={8}
                    style={({ pressed }) => [
                      styles.link,
                      { opacity: pressed ? 0.55 : 1 },
                    ]}
                  >
                    <Text style={styles.linkText}>Abrir documento</Text>
                    <MaterialCommunityIcons
                      name="open-in-new"
                      size={14}
                      color={colors.goldDeep}
                    />
                  </Pressable>
                ) : null}
              </View>
            </View>
          ))}
        </View>
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="Arte sacra" eyebrow="Beleza a serviço da fé" />
        <SmallText style={{ marginTop: 10 }}>
          As imagens usadas no aplicativo são obras em domínio público, reproduzidas a
          partir do Wikimedia Commons. Os créditos são apresentados abaixo.
        </SmallText>
        <View style={{ marginTop: 14, gap: 13 }}>
          {creditosArte.map((arte) => (
            <View key={arte.id} style={styles.artRow}>
              <View style={styles.artIcon}>
                <MaterialCommunityIcons
                  name="image-outline"
                  size={18}
                  color={colors.goldDeep}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.artTitle}>{arte.titulo}</Text>
                <Text style={styles.artAuthor}>
                  {arte.autor} · {arte.ano}
                </Text>
                <Text style={styles.artLocal}>{arte.local}</Text>
                <Text style={styles.artDescription}>{arte.descricao}</Text>
                <Pressable
                  accessibilityRole="link"
                  onPress={() => openLink(arte.url)}
                  hitSlop={8}
                  style={({ pressed }) => [
                    styles.link,
                    { opacity: pressed ? 0.55 : 1 },
                  ]}
                >
                  <Text style={styles.linkText}>Ver no Wikimedia Commons</Text>
                  <MaterialCommunityIcons
                    name="open-in-new"
                    size={14}
                    color={colors.goldDeep}
                  />
                </Pressable>
              </View>
            </View>
          ))}
        </View>
        <SourceNote>
          As reproduções são de obras de arte em domínio público. O aplicativo não
          reivindica direitos sobre elas.
        </SourceNote>
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="Sobre o conteúdo" eyebrow="Fidelidade e humildade" />
        <BodyText style={{ marginTop: 11 }}>{notaConteudo}</BodyText>
        <BodyText style={{ marginTop: 11 }}>
          Este aplicativo não substitui a catequese, a orientação do pároco, o estudo do
          Catecismo nem a participação na vida sacramental. Se você encontrar uma
          imprecisão, procure a Igreja local para esclarecer.
        </BodyText>
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="Privacidade" eyebrow="Seus dados ficam com você" />
        <BodyText style={{ marginTop: 11 }}>{notaPrivacidade}</BodyText>
        <View style={styles.privacyTags}>
          <View style={styles.privacyTag}>
            <MaterialCommunityIcons name="cellphone-lock" size={15} color={colors.goldDeep} />
            <Text style={styles.privacyTagText}>Uso local</Text>
          </View>
          <View style={styles.privacyTag}>
            <MaterialCommunityIcons name="account-off-outline" size={15} color={colors.goldDeep} />
            <Text style={styles.privacyTagText}>Sem cadastro</Text>
          </View>
          <View style={styles.privacyTag}>
            <MaterialCommunityIcons name="cloud-off-outline" size={15} color={colors.goldDeep} />
            <Text style={styles.privacyTagText}>Sem envio a servidores</Text>
          </View>
        </View>
      </ParchmentCard>

      <ParchmentCard>
        <Text style={styles.versionTitle}>Consagração a São José</Text>
        <Text style={styles.versionText}>
          Versão 1.0.0 · Aplicativo católico de formação, oração e devoção.
        </Text>
        <Text style={styles.versionText}>
          Desenvolvido com respeito à doutrina e à tradição da Igreja. “São José, rogai
          por nós.”
        </Text>
      </ParchmentCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  sourceRow: { flexDirection: 'row', gap: 11, alignItems: 'flex-start' },
  sourceBullet: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.26)',
    backgroundColor: 'rgba(201,164,92,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sourceType: {
    fontFamily: fonts.display,
    fontSize: 8,
    letterSpacing: 1.2,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  sourceTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 17.5,
    lineHeight: 21,
    color: colors.ink,
    marginTop: 1,
  },
  sourceAuthor: {
    fontFamily: fonts.bodyItalic,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.goldDeep,
    marginTop: 1,
  },
  sourceDescription: {
    fontFamily: fonts.body,
    fontSize: 14.6,
    lineHeight: 21,
    color: colors.inkSoft,
    marginTop: 5,
  },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  linkText: {
    fontFamily: fonts.display,
    fontSize: 8.5,
    letterSpacing: 1.05,
    textTransform: 'uppercase',
    color: colors.goldDeep,
    textDecorationLine: 'underline',
  },
  artRow: { flexDirection: 'row', gap: 11, alignItems: 'flex-start' },
  artIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.26)',
    backgroundColor: 'rgba(201,164,92,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  artTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 17,
    lineHeight: 21,
    color: colors.ink,
  },
  artAuthor: {
    fontFamily: fonts.bodyItalic,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.goldDeep,
    marginTop: 1,
  },
  artLocal: {
    fontFamily: fonts.body,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.inkMuted,
  },
  artDescription: {
    fontFamily: fonts.body,
    fontSize: 14.4,
    lineHeight: 20.5,
    color: colors.inkSoft,
    marginTop: 4,
  },
  privacyTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  privacyTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.25)',
    backgroundColor: 'rgba(201,164,92,0.09)',
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  privacyTagText: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 16,
    color: colors.inkSoft,
  },
  versionTitle: {
    fontFamily: fonts.display,
    fontSize: 17,
    letterSpacing: 0.8,
    color: colors.ink,
  },
  versionText: {
    fontFamily: fonts.body,
    fontSize: 14.5,
    lineHeight: 21,
    color: colors.inkSoft,
    marginTop: 7,
  },
});
