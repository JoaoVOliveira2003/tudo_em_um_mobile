export enum EnumPeriodicidadeMeta {
  diaria = 1,
  semanal = 2,
  mensal = 3,
  anual = 4
}

export const PeriodicidadeMetaLista = [
  { codigo: EnumPeriodicidadeMeta.diaria, descricao: 'Diária' },
  { codigo: EnumPeriodicidadeMeta.semanal, descricao: 'Semanal' },
  { codigo: EnumPeriodicidadeMeta.mensal, descricao: 'Mensal' },
  { codigo: EnumPeriodicidadeMeta.anual, descricao: 'Anual' },
];

export function getPeriodicidadeMeta(codigo: number): string {
  return PeriodicidadeMetaLista.find(item => item.codigo === codigo)?.descricao ?? 'Não encontrado';
}
