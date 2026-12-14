import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import {
  joseEventos,
  josePatronagens,
  joseSimbolos,
  joseVirtudes,
} from '@/content/jose';
import { FleurDeLis } from '@/components/ornaments';
import {
  ArtFrame,
  BodyText,
  Bullet,
  GoldButton,
  ParchmentCard,
  QuoteCard,
  Screen,
  SectionTitle,
  SmallText,
  SourceNote,
} from '@/components/ui';
import { colors, fonts } from '@/theme';

const murillo = require('../../assets/art/sao-jose-murillo.jpg');
const laTour = require('../../assets/art/sao-jose-carpinteiro-la-tour.jpg');

export default function ConhecaScreen() {
  return (
    <Screen
      eyebrow="Vida, missão e virtudes"
      title="Conheça São José"
      subtitle="O homem justo a quem Deus confiou a guarda do Redentor e o cuidado da Virgem Maria."
    >
      <ArtFrame
        source={murillo}
        height={382}
        arch
        caption="Murillo · c. 1670"
      />

      <ParchmentCard>
        <SectionTitle title="Quem é São José?" eyebrow="O pai adotivo de Jesus" />
        <BodyText style={{ marginTop: 13 }}>
          São José era um carpinteiro de Nazaré, descendente de Davi, prometido em
          matrimônio a Maria. Os Evangelhos o apresentam como um homem justo, que acolhe
          o mistério de Deus com fé e obedece prontamente à sua vontade.
        </BodyText>
        <BodyText style={{ marginTop: 11 }}>
          A Igreja o venera como esposo de Maria, pai adotivo de Jesus e guardião do
          Redentor. Ele não escreveu nada, não deixou discursos e não aparece em primeiro
          plano. No entanto, a sua presença discreta foi essencial para a Sagrada Família
          e continua a ser escola de santidade para a Igreja.
        </BodyText>
        <SourceNote>
          Os Evangelhos não registram nenhuma palavra de São José. O seu silêncio é
          eloquente: fala por meio da obediência, do trabalho e do cuidado.
        </SourceNote>
      </ParchmentCard>

      <View style={{ marginTop: 8 }}>
        <SectionTitle
          title="O que os Evangelhos dizem"
          eyebrow="A fonte primeira"
          tone="dark"
          align="center"
        />
      </View>

      <ParchmentCard>
        {joseEventos.map((evento, index) => (
          <View key={evento.titulo} style={styles.timelineRow}>
            <View style={styles.timelineRail}>
              <View style={styles.timelineDot} />
              {index < joseEventos.length - 1 ? <View style={styles.timelineLine} /> : null}
            </View>
            <View style={{ flex: 1, paddingBottom: index < joseEventos.length - 1 ? 17 : 0 }}>
              <Text style={styles.timelineRef}>{evento.referencia}</Text>
              <Text style={styles.timelineTitle}>{evento.titulo}</Text>
              <Text style={styles.timelineBody}>{evento.texto}</Text>
            </View>
          </View>
        ))}
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="Sua missão na Sagrada Família" eyebrow="Guardar e servir" />
        <BodyText style={{ marginTop: 13 }}>
          José recebeu de Deus uma missão única: cuidar de Jesus e de Maria. Ele deu ao
          Menino o nome, ofereceu-o no Templo, protegeu-o da ira de Herodes, levou-o ao
          Egito e o educou em Nazaré. A sua paternidade foi real, vivida no cuidado
          cotidiano, na provisão e na proteção.
        </BodyText>
        <BodyText style={{ marginTop: 11 }}>
          A Igreja chama José de “Guardião do Redentor”. Não porque ele tenha criado o
          Filho de Deus, mas porque Deus quis confiar-lhe a guarda do seu tesouro mais
          precioso. José respondeu com uma fidelidade que atravessou as noites escuras,
          as viagens difíceis e os silêncios de Deus.
        </BodyText>
        <View style={{ marginTop: 16 }}>
          <QuoteCard
            quote="São José foi chamado por Deus para servir directamente à Pessoa e à missão de Jesus, mediante o exercício da sua paternidade."
            attribution="São João Paulo II · Redemptoris Custos, 8"
          />
        </View>
      </ParchmentCard>

      <View style={{ marginTop: 8 }}>
        <SectionTitle
          title="As virtudes de São José"
          eyebrow="Uma escola de vida"
          tone="dark"
          align="center"
        />
      </View>

      <ParchmentCard>
        {joseVirtudes.map((virtude, index) => (
          <View key={virtude.nome}>
            <View style={styles.virtueRow}>
              <View style={styles.virtueFleur}>
                <FleurDeLis size={15} color={colors.goldDeep} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.virtueTitle}>{virtude.nome}</Text>
                <Text style={styles.virtueText}>{virtude.texto}</Text>
              </View>
            </View>
            {index < joseVirtudes.length - 1 ? (
              <View style={styles.hairline} />
            ) : null}
          </View>
        ))}
      </ParchmentCard>

      <View style={{ marginTop: 8 }}>
        <SectionTitle
          title="Sinais na arte sacra"
          eyebrow="A linguagem dos símbolos"
          tone="dark"
          align="center"
        />
      </View>

      <ArtFrame
        source={laTour}
        height={315}
        caption="Georges de La Tour · c. 1642"
      />

      <ParchmentCard>
        {joseSimbolos.map((simbolo, index) => (
          <View key={simbolo.titulo}>
            <Text style={styles.simboloTitle}>{simbolo.titulo}</Text>
            <Text style={styles.simboloText}>{simbolo.texto}</Text>
            {index < joseSimbolos.length - 1 ? <View style={styles.hairline} /> : null}
          </View>
        ))}
        <SourceNote>
          Os símbolos são chaves de leitura da tradição cristã; não substituem o
          testemunho dos Evangelhos.
        </SourceNote>
      </ParchmentCard>

      <ParchmentCard>
        <SectionTitle title="São José na vida da Igreja" eyebrow="Uma devoção antiga" />
        <BodyText style={{ marginTop: 13 }}>
          A devoção a São José cresceu ao longo dos séculos. Santa Teresa de Ávila, no
          século XVI, recomendava com força a sua intercessão. Em 1870, Pio IX o
          proclamou Padroeiro da Igreja Universal; em 1955, Pio XII instituiu a memória
          de São José Operário; e João Paulo II dedicou-lhe a exortação Redemptoris
          Custos, em 1989.
        </BodyText>
        <BodyText style={{ marginTop: 11 }}>
          Em 2020, o Papa Francisco publicou a carta apostólica Patris Corde e convocou
          um Ano de São José. A Igreja reconhece nele um pai espiritual, um modelo de
          vida interior e um intercessor para todas as necessidades.
        </BodyText>
        <View style={{ marginTop: 15, gap: 9 }}>
          {josePatronagens.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
        </View>
        <SourceNote>
          A devoção não é um culto paralelo: São José é venerado como santo e invocado
          como intercessor. A adoração pertence somente a Deus.
        </SourceNote>
      </ParchmentCard>

      <ParchmentCard>
        <Text style={styles.ctaEyebrow}>E você?</Text>
        <Text style={styles.ctaTitle}>Um pai para a sua caminhada</Text>
        <SmallText style={{ marginTop: 8 }}>
          Conhecer São José é aprender a confiar, a servir e a permanecer. Se desejar,
          comece agora um caminho de preparação e entregue a ele a sua vida, sua família
          e seus projetos.
        </SmallText>
        <View style={{ marginTop: 15, gap: 10 }}>
          <GoldButton
            label="Conhecer a consagração"
            icon="arrow-right"
            onPress={() => router.push('/consagracao')}
          />
          <GoldButton
            label="Ver a preparação de 33 dias"
            variant="secondary"
            onPress={() => router.push('/preparacao')}
          />
        </View>
      </ParchmentCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  timelineRow: { flexDirection: 'row', gap: 13 },
  timelineRail: { width: 16, alignItems: 'center' },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.gold,
    borderWidth: 1,
    borderColor: colors.goldDeep,
    marginTop: 5,
  },
  timelineLine: {
    width: 1,
    flex: 1,
    minHeight: 18,
    backgroundColor: 'rgba(148,112,47,0.28)',
    marginTop: 5,
  },
  timelineRef: {
    fontFamily: fonts.display,
    fontSize: 9,
    letterSpacing: 1.15,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  timelineTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 18.5,
    lineHeight: 23,
    color: colors.ink,
    marginTop: 2,
  },
  timelineBody: {
    fontFamily: fonts.body,
    fontSize: 15.2,
    lineHeight: 22,
    color: colors.inkSoft,
    marginTop: 3,
  },
  virtueRow: { flexDirection: 'row', gap: 11, paddingVertical: 9 },
  virtueFleur: { width: 22, paddingTop: 2, alignItems: 'center' },
  virtueTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 18.5,
    lineHeight: 22,
    color: colors.ink,
  },
  virtueText: {
    fontFamily: fonts.body,
    fontSize: 15.2,
    lineHeight: 22,
    color: colors.inkSoft,
    marginTop: 2,
  },
  hairline: {
    height: 1,
    backgroundColor: 'rgba(148,112,47,0.18)',
    marginVertical: 9,
    marginLeft: 33,
  },
  simboloTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 18,
    lineHeight: 22,
    color: colors.ink,
  },
  simboloText: {
    fontFamily: fonts.body,
    fontSize: 15.2,
    lineHeight: 22,
    color: colors.inkSoft,
    marginTop: 3,
    marginBottom: 9,
  },
  ctaEyebrow: {
    fontFamily: fonts.display,
    fontSize: 9,
    letterSpacing: 1.5,
    color: colors.goldDeep,
    textTransform: 'uppercase',
  },
  ctaTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 22,
    lineHeight: 27,
    color: colors.ink,
    marginTop: 3,
  },
});
