export enum EnumTipoMeta {
  exercicio = 1,
  saude = 2,
  monetaria = 3,
  outras = 4
}

export const TipoMetaLista = [
  { codigo: EnumTipoMeta.exercicio, descricao: 'Exercício' },
  { codigo: EnumTipoMeta.saude, descricao: 'Saúde' },
  { codigo: EnumTipoMeta.monetaria, descricao: 'Monetária' },
  { codigo: EnumTipoMeta.outras, descricao: 'Outras' },
];

export function getTipoMeta(codigo: number): string {
  return TipoMetaLista.find(item => item.codigo === codigo)?.descricao ?? 'Não encontrado';
}
