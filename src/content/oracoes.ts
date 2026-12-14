import type { Prayer, PrayerCategory } from '@/content/types';

export const categorias: { id: PrayerCategory; titulo: string; descricao: string }[] = [
  {
    id: 'fundamentais',
    titulo: 'Orações fundamentais',
    descricao: 'O essencial da vida cristã',
  },
  {
    id: 'jose',
    titulo: 'Orações a São José',
    descricao: 'Súplicas e memórias da devoção josefina',
  },
  {
    id: 'ladainha',
    titulo: 'Ladainha',
    descricao: 'A oração litânica aprovada pela Igreja',
  },
  {
    id: 'consagracao',
    titulo: 'Consagração e entrega',
    descricao: 'Para o dia 33 e para a renovação diária',
  },
];

export const oracoes: Prayer[] = [
  {
    id: 'sinal-da-cruz',
    titulo: 'Sinal da Cruz',
    categoria: 'fundamentais',
    resumo: 'O começo de toda oração cristã.',
    texto: ['Em nome do Pai, e do Filho, e do Espírito Santo. Amém.'],
  },
  {
    id: 'pai-nosso',
    titulo: 'Pai-Nosso',
    categoria: 'fundamentais',
    resumo: 'A oração que Jesus ensinou aos discípulos.',
    texto: [
      'Pai nosso, que estais nos céus, santificado seja o vosso nome; venha a nós o vosso Reino; seja feita a vossa vontade, assim na terra como no céu.',
      'O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.',
    ],
    fonte: 'Mt 6,9-13.',
  },
  {
    id: 'ave-maria',
    titulo: 'Ave-Maria',
    categoria: 'fundamentais',
    resumo: 'A saudação do anjo e a súplica da Igreja.',
    texto: [
      'Ave, Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus.',
      'Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém.',
    ],
    fonte: 'Cf. Lc 1,28.42.',
  },
  {
    id: 'gloria',
    titulo: 'Glória ao Pai',
    categoria: 'fundamentais',
    resumo: 'Louvor à Santíssima Trindade.',
    texto: ['Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.'],
  },
  {
    id: 'creio',
    titulo: 'Creio',
    categoria: 'fundamentais',
    resumo: 'O Símbolo dos Apóstolos.',
    texto: [
      'Creio em Deus Pai todo-poderoso, criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor; que foi concebido pelo poder do Espírito Santo, nasceu da Virgem Maria, padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado; desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos.',
      'Creio no Espírito Santo, na Santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na vida eterna. Amém.',
    ],
  },
  {
    id: 'oracao-sao-jose',
    titulo: 'A vós, São José',
    categoria: 'jose',
    resumo: 'Oração tradicional de confiança e proteção.',
    texto: [
      'A vós, São José, recorremos em nossa tribulação e, depois de termos implorado o auxílio de vossa santíssima Esposa, cheios de confiança solicitamos também o vosso patrocínio. Por aquela caridade que vos uniu à Virgem Imaculada, Mãe de Deus, e pelo amor paternal que tivestes ao Menino Jesus, ardentemente vos suplicamos que lanceis um olhar benigno sobre a herança que Jesus Cristo conquistou com o seu sangue e nos assistais em nossas necessidades com o vosso poder e socorro.',
      'Protegei, ó guardião da Sagrada Família, a escolhida descendência de Jesus Cristo; afastai de nós, ó pai amantíssimo, toda a contaminação do erro e da corrupção; assisti-nos do alto do céu, ó nosso fortíssimo libertador, em todas as lutas contra o poder das trevas; e, assim como outrora livrastes o Menino Jesus do perigo de morte, defendei hoje a Santa Igreja de Deus de todas as ciladas de seus inimigos e de toda a adversidade. Amém.',
    ],
    nota: 'Oração tradicional difundida na devoção católica a São José. Não é uma fórmula litúrgica oficial.',
  },
  {
    id: 'memorare-sao-jose',
    titulo: 'Memorare a São José',
    categoria: 'jose',
    resumo: 'Uma súplica confiante ao guardião do Redentor.',
    texto: [
      'Lembrai-vos, ó puríssimo Esposo da Virgem Maria e nosso amantíssimo Protetor, São José, que nunca se ouviu dizer que alguém recorresse à vossa proteção, implorasse a vossa assistência e não fosse atendido.',
      'Cheio de confiança em vós, venho à vossa presença; a vós me recomendo com toda a alma. Não desprezeis as minhas súplicas, ó guardião do Redentor, mas acolhei-as com bondade e atendei-as. Amém.',
    ],
    nota: 'Oração tradicional, inspirada no Memorare de Nossa Senhora.',
  },
  {
    id: 'salve-guardiao',
    titulo: 'Salve, Guardião do Redentor',
    categoria: 'jose',
    resumo: 'A oração com que o Papa Francisco conclui a Patris Corde.',
    texto: [
      'Salve, guardião do Redentor e esposo da Virgem Maria! A vós, Deus confiou o seu Filho; em vós, Maria depositou a sua confiança; convosco, Cristo tornou-se homem.',
      'Ó Bem-aventurado José, mostrai-vos pai também para nós e guiai-nos no caminho da vida. Alcançai-nos graça, misericórdia e coragem, e defendei-nos de todo o mal. Amém.',
    ],
    fonte: 'Papa Francisco, Carta Apostólica Patris Corde (2020).',
  },
  {
    id: 'ladainha-sao-jose',
    titulo: 'Ladainha de São José',
    categoria: 'ladainha',
    resumo: 'Aprovada pela Sé Apostólica em 1909, com as invocações de 2021.',
    resposta: 'Rogai por nós.',
    texto: [
      'Senhor, tende piedade de nós.',
      'Cristo, tende piedade de nós.',
      'Senhor, tende piedade de nós.',
      'Cristo, ouvi-nos.',
      'Cristo, atendei-nos.',
      'Deus Pai do céu, tende piedade de nós.',
      'Deus Filho, Redentor do mundo, tende piedade de nós.',
      'Deus Espírito Santo, tende piedade de nós.',
      'Santíssima Trindade, que sois um só Deus, tende piedade de nós.',
    ],
    ladainha: [
      'Santa Maria, Mãe de Deus',
      'São José',
      'Ilustre filho de Davi',
      'Luz dos Patriarcas',
      'Esposo de Maria, Mãe de Deus',
      'Guardião do Redentor',
      'Guardião puríssimo da Virgem',
      'Provedor do Filho de Deus',
      'Zeloso defensor de Cristo',
      'Servo de Cristo',
      'Ministro da salvação',
      'Chefe da Sagrada Família',
      'José justíssimo',
      'José castíssimo',
      'José prudentíssimo',
      'José fortíssimo',
      'José obedientíssimo',
      'José fidelíssimo',
      'Exemplo de paciência',
      'Amante da pobreza',
      'Modelo dos trabalhadores',
      'Honra da vida em família',
      'Guardião das virgens',
      'Sustentáculo das famílias',
      'Amparo nas dificuldades',
      'Socorro dos miseráveis',
      'Esperança dos enfermos',
      'Patrono dos exilados',
      'Patrono dos aflitos',
      'Patrono dos pobres',
      'Patrono dos moribundos',
      'Terror dos demônios',
      'Protetor da Santa Igreja',
    ],
    fonte: 'Congregação para o Culto Divino e a Disciplina dos Sacramentos, Carta de 1º de maio de 2021; tradução brasileira da CNBB.',
    nota: 'A resposta “Rogai por nós” pode ser repetida em voz alta após cada invocação. Conclua com a oração abaixo.',
    conclusao: [
      'Cordeiro de Deus, que tirais o pecado do mundo, perdoai-nos, Senhor.',
      'Cordeiro de Deus, que tirais o pecado do mundo, ouvi-nos, Senhor.',
      'Cordeiro de Deus, que tirais o pecado do mundo, tende piedade de nós.',
      'V. Ele o fez senhor de sua casa. R. E de todos os seus bens o despenseiro.',
      'Oremos. Ó Deus, que em vossa inefável providência escolhestes São José para esposo de Maria, Mãe do vosso Filho, concedei que, venerando-o como protetor na terra, mereçamos tê-lo como intercessor no céu. Por Cristo, nosso Senhor. Amém.',
    ],
  },
  {
    id: 'oracao-trabalho',
    titulo: 'Pelo trabalho e pelos trabalhadores',
    categoria: 'jose',
    resumo: 'Uma súplica a São José Operário.',
    texto: [
      'São José, carpinteiro de Nazaré, que sustentastes a Sagrada Família com o trabalho das vossas mãos, olhai para todos os que buscam o pão de cada dia.',
      'Alcançai dignidade para os que trabalham, esperança para os que procuram emprego e proteção para os que são explorados. Ensinai-nos a trabalhar com honestidade, a descansar com confiança e a servir ao bem comum. Amém.',
    ],
    nota: 'Oração composta para este aplicativo, inspirada na tradição de São José Operário.',
  },
  {
    id: 'oracao-familia',
    titulo: 'Pela família',
    categoria: 'jose',
    resumo: 'Sob a proteção da Sagrada Família.',
    texto: [
      'Senhor, que confiastes a São José o cuidado de Jesus e de Maria, abençoai a nossa família. Dai-nos a graça de nos escutarmos com paciência, de pedirmos perdão com humildade e de servirmos uns aos outros com alegria.',
      'Protegei os casais, os filhos, os avós e todos os que vivem sozinhos. Que a nossa casa seja um lugar de oração, de acolhida e de paz. Por Cristo, nosso Senhor. Amém.',
    ],
    nota: 'Oração composta para este aplicativo.',
  },
  {
    id: 'oracao-migrantes',
    titulo: 'Pelos migrantes e aflitos',
    categoria: 'jose',
    resumo: 'Com São José, que conheceu a estrada do exílio.',
    texto: [
      'São José, que levaste Jesus e Maria para o Egito e conheceste a incerteza do caminho, olhai para os migrantes, os refugiados e todos os que perderam a sua terra.',
      'Protegei os que atravessam mares e fronteiras, os que são explorados e os que não encontram acolhida. Dai-nos um coração atento aos aflitos e coragem para nos aproximarmos de quem sofre. Amém.',
    ],
    nota: 'Oração composta para este aplicativo, inspirada em Patris Corde, 5.',
  },
  {
    id: 'ato-consagracao',
    titulo: 'Ato de Consagração a São José',
    categoria: 'consagracao',
    resumo: 'A entrega que coroa os 33 dias.',
    texto: [
      'Em nome do Pai, e do Filho, e do Espírito Santo. Amém.',
      'Ó Deus, Pai de misericórdia, que confiastes a São José a guarda do Redentor e o cuidado da Virgem Maria, eu vos agradeço por tudo o que recebi: a vida, a fé, a família, o trabalho e a esperança. Reconheço que tudo é dom vosso e que, sem vós, nada posso fazer.',
      'São José, pai e guardião da Sagrada Família, hoje me confio à vossa intercessão e à vossa paternidade espiritual. Não vos coloco no lugar de Deus, mas quero acolher-vos como modelo e protetor, para pertencer mais plenamente a Jesus Cristo. Guardai a minha fé, a minha família, o meu trabalho, as minhas alegrias e as minhas dificuldades.',
      'Ensinai-me a viver com humildade, a escutar em silêncio, a obedecer com confiança, a trabalhar com dignidade e a amar com fidelidade. Alcançai-me a graça de imitar as vossas virtudes e de servir a Igreja e os pobres com generosidade.',
      'Eu me consagro a vós, São José, para que, sob a vossa proteção, eu seja cada dia mais de Cristo, com Maria, na comunhão da Igreja. Que a minha vida seja uma resposta fiel ao amor de Deus. Amém.',
      'São José, guardião do Redentor, rogai por nós.',
    ],
    nota: 'Texto devocional composto para este aplicativo. Não é uma fórmula litúrgica oficial; a consagração a São José é uma devoção privada. Se possível, reze-o após a confissão e a participação na Santa Missa, no dia 33, e renove-o diariamente.',
  },
  {
    id: 'renovacao',
    titulo: 'Renovação diária da consagração',
    categoria: 'consagracao',
    resumo: 'Para recordar e renovar a entrega.',
    texto: [
      'São José, guardião do Redentor e esposo de Maria, renovo hoje a entrega que fiz a Deus sob a vossa proteção. Guardai o meu coração de todo o mal, ajudai-me a viver este dia com fé, humildade e caridade, e conduzi-me sempre a Jesus.',
      'São José, rogai por nós. Amém.',
    ],
    nota: 'Oração composta para este aplicativo.',
  },
];

export function getPrayer(id: string): Prayer | undefined {
  return oracoes.find((oracao) => oracao.id === id);
}

export function prayersByCategory(category: PrayerCategory): Prayer[] {
  return oracoes.filter((oracao) => oracao.categoria === category);
}
