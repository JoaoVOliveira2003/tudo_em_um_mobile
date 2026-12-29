export enum EnumDiaSemana {
  domingo = 1,
  segunda = 2,
  terca = 3,
  quarta = 4,
  quinta = 5,
  sexta = 6,
  sabado = 7
}

export const DiaSemanaLista = [
  { codigo: EnumDiaSemana.domingo, descricao: 'Dom' },
  { codigo: EnumDiaSemana.segunda, descricao: 'Seg' },
  { codigo: EnumDiaSemana.terca, descricao: 'Ter' },
  { codigo: EnumDiaSemana.quarta, descricao: 'Qua' },
  { codigo: EnumDiaSemana.quinta, descricao: 'Qui' },
  { codigo: EnumDiaSemana.sexta, descricao: 'Sex' },
  { codigo: EnumDiaSemana.sabado, descricao: 'Sáb' }
]

export function getDiaSemana(codigo: number): string {
  return DiaSemanaLista.find(item => item.codigo === codigo)?.descricao ?? 'Não encontrado'
}
