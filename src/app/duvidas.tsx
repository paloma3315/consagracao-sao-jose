import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { faqCategorias } from '@/content/faq';
import type { Faq } from '@/content/types';
import {
  GoldButton,
  ParchmentCard,
  Screen,
  SectionTitle,
  SmallText,
  tapFeedback,
} from '@/components/ui';
import { colors, fonts } from '@/theme';

function FaqRow({
  item,
  open,
  onToggle,
  last,
}: {
  item: Faq;
  open: boolean;
  onToggle: () => void;
  last: boolean;
}) {
  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => {
          tapFeedback();
          onToggle();
        }}
        style={({ pressed }) => [styles.questionRow, { opacity: pressed ? 0.72 : 1 }]}
      >
        <Text style={styles.question}>{item.pergunta}</Text>
        <MaterialCommunityIcons
          name={open ? 'minus' : 'plus'}
          size={19}
          color={colors.goldDeep}
        />
      </Pressable>
      {open ? (
        <View style={styles.answerWrap}>
          {item.resposta.map((paragraph) => (
            <Text key={paragraph} style={styles.answer}>
              {paragraph}
            </Text>
          ))}
        </View>
      ) : null}
      {!last ? <View style={styles.hairline} /> : null}
    </View>
  );
}

export default function DuvidasScreen() {
  const [openId, setOpenId] = useState<string | null>('o-que-e');

  return (
    <Screen
      eyebrow="Fé que busca compreender"
      title="Dúvidas frequentes"
      subtitle="Respostas claras para caminhar com liberdade e confiança."
    >
      <ParchmentCard>
        <SectionTitle title="Antes de começar" eyebrow="Acolher a pergunta" />
        <SmallText style={{ marginTop: 10 }}>
          A devoção a São José é simples, mas toca em temas importantes da fé católica.
          Estas respostas não substituem a orientação do seu pároco nem o estudo do
          Catecismo. Elas querem apenas ajudar você a dar o próximo passo.
        </SmallText>
      </ParchmentCard>

      {faqCategorias.map((categoria) => (
        <View key={categoria.titulo} style={{ gap: 10 }}>
          <View style={{ marginTop: 8 }}>
            <SectionTitle
              title={categoria.titulo}
              eyebrow="Perguntas e respostas"
              tone="dark"
              align="center"
              divider={false}
            />
          </View>
          <ParchmentCard noPadding style={{ overflow: 'visible' }}>
            {categoria.itens.map((item, index) => (
              <FaqRow
                key={item.id}
                item={item}
                open={openId === item.id}
                last={index === categoria.itens.length - 1}
                onToggle={() => setOpenId(openId === item.id ? null : item.id)}
              />
            ))}
          </ParchmentCard>
        </View>
      ))}

      <ParchmentCard>
        <Text style={styles.helpTitle}>Ainda ficou uma dúvida?</Text>
        <Text style={styles.helpText}>
          Converse com o seu pároco, com um diretor espiritual ou com alguém preparado
          na sua comunidade. Nenhum aplicativo substitui o acompanhamento pessoal e a
          vida sacramental.
        </Text>
        <GoldButton
          label="Escolher minha data"
          icon="calendar-check-outline"
          onPress={() => router.push('/data')}
          style={{ marginTop: 14 }}
        />
      </ParchmentCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  questionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 17,
    paddingVertical: 15,
  },
  question: {
    flex: 1,
    fontFamily: fonts.bodySemibold,
    fontSize: 17.5,
    lineHeight: 22,
    color: colors.ink,
  },
  answerWrap: {
    paddingHorizontal: 17,
    paddingBottom: 16,
    gap: 9,
  },
  answer: {
    fontFamily: fonts.body,
    fontSize: 15.4,
    lineHeight: 22.5,
    color: colors.inkSoft,
  },
  hairline: {
    height: 1,
    backgroundColor: 'rgba(148,112,47,0.16)',
    marginHorizontal: 17,
  },
  helpTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 21,
    lineHeight: 25,
    color: colors.ink,
  },
  helpText: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.inkSoft,
    marginTop: 6,
  },
});
