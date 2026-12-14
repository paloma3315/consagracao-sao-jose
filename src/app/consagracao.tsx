import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import {
  consagracaoCompromissos,
  consagracaoDimensoes,
  consagracaoIntroducao,
  consagracaoNaoE,
  consagracaoPassos,
} from '@/content/consagracao';
import {
  BodyText,
  Bullet,
  GoldButton,
  ParchmentCard,
  QuoteCard,
  Screen,
  SectionTitle,
  SmallText,
  SourceNote,
  StepNumber,
} from '@/components/ui';
import { colors, fonts } from '@/theme';

export default function ConsagracaoScreen() {
  return (
    <Screen
      eyebrow="Sentido, liberdade e compromisso"
      title="O que é a consagração?"
      subtitle="Uma entrega filial que nos ajuda a pertencer mais plenamente a Jesus Cristo."
    >
      <ParchmentCard>
        <SectionTitle title="Uma entrega, não uma adoração" eyebrow="O coração da consagração" />
        {consagracaoIntroducao.map((paragraph, index) => (
          <BodyText key={`intro-${index}`} style={{ marginTop: 12 }}>
            {paragraph}
          </BodyText>
        ))}
        <View style={{ marginTop: 16 }}>
          <SourceNote>
            A Igreja distingue adoração (latria), devida somente a Deus, da veneração
            (dulia) dos santos. A consagração a São José é uma forma de entrega e
            confiança, sempre ordenada a Cristo.
          </SourceNote>
        </View>
      </ParchmentCard>

      <QuoteCard
        dark
        quote="Com coração de pai: assim José amou a Jesus, designado nos quatro Evangelhos como «o filho de José»."
        attribution="Papa Francisco · Patris Corde, introdução"
      />

      <View style={{ marginTop: 8 }}>
        <SectionTitle
          title="O que ela não é"
          eyebrow="Para evitar mal-entendidos"
          tone="dark"
          align="center"
        />
      </View>

      <View style={{ gap: 10 }}>
        {consagracaoNaoE.map((item, index) => (
          <ParchmentCard key={item.titulo}>
            <View style={styles.naoRow}>
              <View style={styles.naoIcon}>
                <MaterialCommunityIcons
                  name="close"
                  size={16}
                  color={colors.goldDeep}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.naoTitle}>{item.titulo}</Text>
                <Text style={styles.naoText}>{item.texto}</Text>
              </View>
              <Text style={styles.naoNumber}>{String(index + 1).padStart(2, '0')}</Text>
            </View>
          </ParchmentCard>
        ))}
      </View>

      <ParchmentCard>
        <SectionTitle title="Três dimensões" eyebrow="Como o caminho nos transforma" />
        <View style={{ marginTop: 14, gap: 14 }}>
          {consagracaoDimensoes.map((item) => (
            <View key={item.numero} style={styles.dimensaoRow}>
              <Text style={styles.dimensaoNumero}>{item.numero}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.dimensaoTitulo}>{item.titulo}</Text>
                <Text style={styles.dimensaoTexto}>{item.texto}</Text>
              </View>
            </View>
          ))}
        </View>
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="Por que 33 dias?" eyebrow="Um ritmo de preparação" />
        <BodyText style={{ marginTop: 13 }}>
          O número 33 recorda os anos da vida terrena de Jesus e a tradição das
          preparações de 33 dias. Não é uma exigência da Igreja nem uma fórmula
          automática de graça. É um método que nos ajuda a criar um ritmo de oração,
          leitura e conversão.
        </BodyText>
        <BodyText style={{ marginTop: 11 }}>
          O formato mais difundido foi popularizado no século XXI, inspirado na
          preparação de 33 dias da consagração mariana. A Igreja acolhe a devoção, mas
          deixa ao fiel a liberdade de escolher datas, textos e modos de preparação. O
          importante é a seriedade do caminho, não o cumprimento rígido de um esquema.
        </BodyText>
        <View style={{ marginTop: 15, gap: 11 }}>
          {consagracaoPassos.map((step, index) => (
            <View key={step.titulo} style={styles.passoRow}>
              <StepNumber number={index + 1} />
              <View style={{ flex: 1 }}>
                <Text style={styles.passoTitulo}>{step.titulo}</Text>
                <Text style={styles.passoTexto}>{step.texto}</Text>
              </View>
            </View>
          ))}
        </View>
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="Compromissos de um consagrado" eyebrow="A entrega se torna vida" />
        <SmallText style={{ marginTop: 10 }}>
          A consagração não termina no dia 33. Ela pede uma resposta cotidiana. Estes
          compromissos não são um peso, mas um caminho de liberdade.
        </SmallText>
        <View style={{ marginTop: 13, gap: 9 }}>
          {consagracaoCompromissos.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
        </View>
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="E a consagração a Nossa Senhora?" eyebrow="Duas devoções, um só Cristo" />
        <BodyText style={{ marginTop: 12 }}>
          Quem já se consagrou a Nossa Senhora pode se consagrar também a São José. As
          duas devoções não competem: Maria nos ensina a acolher a vontade de Deus e a
          nos entregarmos a Jesus; José nos ensina a obedecer, proteger e servir com
          fidelidade.
        </BodyText>
        <BodyText style={{ marginTop: 11 }}>
          Deus confiou a José o cuidado de Maria e de Jesus. Ao nos aproximarmos de São
          José, também nos aproximamos da Sagrada Família. O centro continua sendo
          Cristo; Maria e José nos ajudam a caminhar até ele.
        </BodyText>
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
        <Text style={styles.avisoTitulo}>Uma devoção livre, vivida na Igreja</Text>
        <Text style={styles.avisoTexto}>
          A consagração a São José é uma devoção privada. Não é um sacramento e não
          substitui a vida sacramental. Se você deseja fazer esse caminho, procure um
          sacerdote, participe da Santa Missa e viva-o em comunhão com a comunidade.
        </Text>
      </ParchmentCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  naoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 11 },
  naoIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(148,112,47,0.28)',
    backgroundColor: 'rgba(201,164,92,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  naoTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 17.5,
    lineHeight: 21,
    color: colors.ink,
  },
  naoText: {
    fontFamily: fonts.body,
    fontSize: 14.8,
    lineHeight: 21,
    color: colors.inkSoft,
    marginTop: 2,
  },
  naoNumber: {
    fontFamily: fonts.display,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.goldDeep,
    opacity: 0.55,
    marginTop: 4,
  },
  dimensaoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  dimensaoNumero: {
    fontFamily: fonts.displayBold,
    fontSize: 21,
    lineHeight: 24,
    color: colors.goldDeep,
    opacity: 0.55,
  },
  dimensaoTitulo: {
    fontFamily: fonts.bodySemibold,
    fontSize: 18.5,
    lineHeight: 22,
    color: colors.ink,
  },
  dimensaoTexto: {
    fontFamily: fonts.body,
    fontSize: 15.2,
    lineHeight: 22,
    color: colors.inkSoft,
    marginTop: 2,
  },
  passoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  passoTitulo: {
    fontFamily: fonts.bodySemibold,
    fontSize: 17.5,
    lineHeight: 21,
    color: colors.ink,
  },
  passoTexto: {
    fontFamily: fonts.body,
    fontSize: 14.8,
    lineHeight: 21,
    color: colors.inkSoft,
    marginTop: 2,
  },
  avisoTitulo: {
    fontFamily: fonts.bodySemibold,
    fontSize: 19,
    lineHeight: 23,
    color: colors.ink,
  },
  avisoTexto: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.inkSoft,
    marginTop: 7,
  },
});
