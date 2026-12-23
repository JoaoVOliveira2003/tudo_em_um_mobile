export enum EnumTipoTreino {
  pernas = 1,
  costas = 2,
  biceps = 3,
  peitoral = 4,
  ombro = 5,
  triceps = 6
}

export const TipoTreinoLista = [
  { codigo: EnumTipoTreino.pernas, descricao: 'Pernas' },
  { codigo: EnumTipoTreino.costas, descricao: 'Costas' },
  { codigo: EnumTipoTreino.biceps, descricao: 'Biceps' },
  { codigo: EnumTipoTreino.peitoral, descricao: 'Peitoral' },
  { codigo: EnumTipoTreino.ombro, descricao: 'Ombro' },
  { codigo: EnumTipoTreino.triceps, descricao: 'Triceps' },
];

export function getTipoTreino(codigo: number): string {
  return TipoTreinoLista.find(item => item.codigo === codigo)?.descricao ?? 'Não encontrado';
}

// const options = TipoTreinoLista.map(item => ({
//   label: item.descricao,
//   value: item.codigo
// }));
