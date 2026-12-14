import type { Source } from '@/content/types';

export const fontes: Source[] = [
  {
    id: 'catecismo',
    titulo: 'Catecismo da Igreja Católica',
    autor: 'Igreja Católica',
    ano: '1992; edição típica latina 1997',
    tipo: 'magisterio',
    url: 'https://www.vatican.va/archive/cathechism_po/index_new/prima-pagina-cic_po.html',
    descricao:
      'Referência doutrinal para a fé católica. O aplicativo dialoga, de modo particular, com os nn. 956, 1014, 1431-1433 e 2683, sobre a comunhão dos santos, a intercessão, a morte cristã e a confissão.',
  },
  {
    id: 'patris-corde',
    titulo: 'Patris Corde — Com coração de pai',
    autor: 'Papa Francisco',
    ano: '2020',
    tipo: 'magisterio',
    url: 'https://www.vatican.va/content/francesco/pt/apost_letters/documents/papa-francesco-lettera-ap_20201208_patris-corde.html',
    descricao:
      'Carta apostólica publicada por ocasião dos 150 anos da proclamação de São José como Padroeiro da Igreja Universal. Apresenta São José como pai amado, na ternura, na obediência, no acolhimento, com coragem criativa, trabalhador e na sombra.',
  },
  {
    id: 'redemptoris-custos',
    titulo: 'Redemptoris Custos — O Guardião do Redentor',
    autor: 'São João Paulo II',
    ano: '1989',
    tipo: 'magisterio',
    url: 'https://www.vatican.va/content/john-paul-ii/pt/apost_exhortations/documents/hf_jp-ii_exh_15081989_redemptoris-custos.html',
    descricao:
      'Exortação apostólica sobre a figura e a missão de São José na vida de Cristo e da Igreja. É uma das principais referências para compreender a paternidade de José, o seu silêncio e o seu serviço ao mistério da salvação.',
  },
  {
    id: 'quamquam-pluries',
    titulo: 'Quamquam Pluries',
    autor: 'Papa Leão XIII',
    ano: '1889',
    tipo: 'magisterio',
    url: 'https://www.vatican.va/content/leo-xiii/pt/encyclicals/documents/hf_l-xiii_enc_15081889_quamquam-pluries.html',
    descricao:
      'Encíclica sobre São José e a Sagrada Família, que aprofundou a devoção ao padroeiro da Igreja e recomendou a oração a ele.',
  },
  {
    id: 'rerum-novarum',
    titulo: 'Rerum Novarum',
    autor: 'Papa Leão XIII',
    ano: '1891',
    tipo: 'magisterio',
    url: 'https://www.vatican.va/content/leo-xiii/pt/encyclicals/documents/hf_l-xiii_enc_15051891_rerum-novarum.html',
    descricao:
      'Encíclica sobre a condição dos trabalhadores. Ajuda a compreender a dignidade do trabalho e a relação de São José com os trabalhadores.',
  },
  {
    id: 'quemadmodum-deus',
    titulo: 'Quemadmodum Deus',
    autor: 'Beato Pio IX',
    ano: '1870',
    tipo: 'magisterio',
    descricao:
      'Decreto que declarou São José Padroeiro da Igreja Universal, em 8 de dezembro de 1870. A referência é histórica e doutrinal; o texto pode ser encontrado em compilações dos documentos pontifícios.',
  },
  {
    id: 'ladainha',
    titulo: 'Ladainha em honra de São José',
    autor: 'Congregação para o Culto Divino e a Disciplina dos Sacramentos',
    ano: '1909; atualização de 2021',
    tipo: 'oracao',
    url: 'https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20210501_invocazioni-san-giuseppe_po.html',
    descricao:
      'Ladainha aprovada pela Sé Apostólica em 1909 e enriquecida com sete invocações em 2021. O aplicativo utiliza a tradução brasileira preparada pela CNBB, com os devidos créditos.',
  },
  {
    id: 'escritura',
    titulo: 'Bíblia Sagrada',
    autor: 'Antigo e Novo Testamento',
    tipo: 'escritura',
    descricao:
      'As referências bíblicas seguem a numeração católica habitual. As citações curtas foram transcritas conforme a tradução litúrgica em uso no Brasil; podem existir pequenas variações entre edições.',
  },
  {
    id: 'teresa',
    titulo: 'Livro da Vida',
    autor: 'Santa Teresa de Ávila',
    ano: 'século XVI',
    tipo: 'estudo',
    descricao:
      'Santa Teresa testemunha a confiança com que recorria a São José e a força da sua intercessão. A referência é citada por Patris Corde, nota 9 (Livro da Vida, 6, 6-8).',
  },
];

export const creditosArte = [
  {
    id: 'murillo-jose',
    titulo: 'São José conduzindo o Menino Jesus',
    autor: 'Bartolomé Esteban Murillo',
    ano: 'c. 1670',
    local: 'Museu Hermitage, São Petersburgo',
    descricao:
      'Imagem de abertura e da seção “Conheça São José”. Obra em domínio público, reproduzida a partir do Wikimedia Commons.',
    url: 'https://commons.wikimedia.org/wiki/File:Murillo_-_St_Joseph_Leading_the_Christ_Child,_1670s.jpg',
  },
  {
    id: 'reni-jose',
    titulo: 'São José e o Menino Jesus',
    autor: 'Guido Reni',
    ano: 'c. 1635-1640',
    local: 'Museum of Fine Arts, Houston',
    descricao:
      'Imagem da seção sobre a ternura de São José. Obra em domínio público, reproduzida a partir do Wikimedia Commons.',
    url: 'https://commons.wikimedia.org/wiki/File:Guido_Reni_-_Saint_Joseph_and_the_Christ_Child_-_Google_Art_Project.jpg',
  },
  {
    id: 'la-tour-carpinteiro',
    titulo: 'São José, o carpinteiro',
    autor: 'Georges de La Tour',
    ano: 'c. 1642',
    local: 'Museu do Louvre, Paris',
    descricao:
      'Imagem da seção sobre o trabalho e a vida oculta. Obra em domínio público, reproduzida a partir do Wikimedia Commons.',
    url: 'https://commons.wikimedia.org/wiki/File:Georges_de_La_Tour._St._Joseph,_the_Carpenter.JPG',
  },
  {
    id: 'murillo-fuga',
    titulo: 'A Fuga para o Egito',
    autor: 'Bartolomé Esteban Murillo',
    ano: 'c. 1647-1650',
    local: 'Detroit Institute of Arts',
    descricao:
      'Imagem da seção sobre a proteção dos migrantes e aflitos. Obra em domínio público, reproduzida a partir do Wikimedia Commons.',
    url: 'https://commons.wikimedia.org/wiki/File:Bartolom%C3%A9_Esteban_Murillo_-_The_Flight_into_Egypt_-_Google_Art_Project.jpg',
  },
];

export const notaConteudo =
  'As meditações, as preces diárias e os textos de apoio deste aplicativo foram redigidos originalmente para este projeto, com base na Escritura, no Catecismo e nos documentos do Magistério citados. O roteiro não reproduz o livro “Consagração a São José”, do Pe. Donald H. Calloway, nem outros materiais protegidos por direitos autorais. As citações pontuais indicam a fonte. Se você encontrar alguma imprecisão, procure a orientação do seu pároco ou de um responsável pela formação na sua diocese.';

export const notaPrivacidade =
  'O aplicativo não pede cadastro, não coleta dados pessoais e não envia informações a servidores. A data escolhida, os dias concluídos e o progresso ficam armazenados apenas no seu dispositivo, por meio de armazenamento local. Nada é compartilhado com terceiros. Se você desinstalar o aplicativo ou limpar os dados do aparelho, essas informações serão apagadas. O botão “Recomeçar”, em Meu progresso, apaga a caminhada salva.';
