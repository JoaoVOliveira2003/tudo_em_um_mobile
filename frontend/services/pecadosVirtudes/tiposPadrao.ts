import type {
  DadosJornada,
  TipoPecadoVirtude
} from '../../src/interface/pecadoVirtudeInterface'

const PECADOS_PADRAO: Array<Omit<TipoPecadoVirtude, 'id'>> = [
  {
    nome: 'Soberba',
    descricao:
      'O orgulho que fecha a escuta e dificulta reconhecer os próprios limites.'
  },
  {
    nome: 'Avareza',
    descricao:
      'O apego excessivo ao que se possui, com medo de partilhar e de confiar.'
  },
  {
    nome: 'Luxúria',
    descricao:
      'A busca do prazer sem cuidado com os próprios limites e com o outro.'
  },
  {
    nome: 'Inveja',
    descricao:
      'A tristeza diante do bem do outro e o desejo de ocupar o lugar que não é seu.'
  },
  {
    nome: 'Gula',
    descricao:
      'O excesso sem medida, que busca preencher o que não se sabe nomear.'
  },
  {
    nome: 'Ira',
    descricao:
      'A reação desmedida que deseja ferir, controlar ou responder na mesma moeda.'
  },
  {
    nome: 'Preguiça',
    descricao:
      'A fuga do esforço e das responsabilidades que pedem a sua presença.'
  }
]

const VIRTUDES_PADRAO: Array<Omit<TipoPecadoVirtude, 'id'>> = [
  {
    nome: 'Humildade',
    descricao: 'Reconhecer os próprios limites e permanecer aberto a aprender.'
  },
  {
    nome: 'Generosidade',
    descricao:
      'Partilhar com alegria, tempo e atenção, olhando para além de si.'
  },
  {
    nome: 'Castidade',
    descricao: 'Viver a afetividade com respeito, inteireza e cuidado.'
  },
  {
    nome: 'Caridade',
    descricao:
      'Amar e servir o próximo de forma gratuita, especialmente quem precisa.'
  },
  {
    nome: 'Temperança',
    descricao:
      'Encontrar equilíbrio e medida em cada escolha, sem excessos nem privações.'
  },
  {
    nome: 'Paciência',
    descricao: 'Sustentar o desconforto e confiar no tempo certo de cada coisa.'
  },
  {
    nome: 'Diligência',
    descricao: 'Cumprir com cuidado e constância aquilo que realmente importa.'
  }
]

export function criarEstadoInicial(): DadosJornada {
  return {
    pecado_tipos: PECADOS_PADRAO.map((tipo, indice) => ({
      id: indice + 1,
      ...tipo
    })),
    pecado_registros: [],
    virtude_tipos: VIRTUDES_PADRAO.map((tipo, indice) => ({
      id: indice + 1,
      ...tipo
    })),
    virtude_registros: []
  }
}
