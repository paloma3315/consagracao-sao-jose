export type DayContent = {
  dia: number;
  titulo: string;
  subtitulo: string;
  etapa: string;
  escritura: string;
  citacao?: string;
  meditacao: string[];
  silencio: string;
  prece: string;
  fonte?: string;
};

export type PrayerCategory = 'fundamentais' | 'jose' | 'ladainha' | 'consagracao';

export type Prayer = {
  id: string;
  titulo: string;
  categoria: PrayerCategory;
  resumo: string;
  texto: string[];
  fonte?: string;
  nota?: string;
  resposta?: string;
  ladainha?: string[];
  conclusao?: string[];
};

export type Faq = {
  id: string;
  pergunta: string;
  resposta: string[];
};

export type Feast = {
  id: string;
  data: string;
  titulo: string;
  tipo: string;
  descricao: string;
  dica?: string;
  nota?: string;
  movel?: boolean;
};

export type Source = {
  id: string;
  titulo: string;
  autor: string;
  ano?: string;
  tipo: 'magisterio' | 'escritura' | 'oracao' | 'arte' | 'estudo';
  url?: string;
  descricao: string;
};

export type FaqCategory = {
  titulo: string;
  itens: Faq[];
};
