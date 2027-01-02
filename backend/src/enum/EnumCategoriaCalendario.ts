export enum EnumCategoriaCalendario {
  despertador = 1,
  academia = 2,
  metas = 3,
  financeiro = 4,
  pecados = 5
}

export const CategoriaCalendarioLista = [
  { codigo: EnumCategoriaCalendario.despertador, descricao: 'Despertador', cor: '#3B82F6' },
  { codigo: EnumCategoriaCalendario.academia, descricao: 'Academia', cor: '#EAB308' },
  { codigo: EnumCategoriaCalendario.metas, descricao: 'Metas', cor: '#16A34A' },
  { codigo: EnumCategoriaCalendario.financeiro, descricao: 'Financeiro', cor: '#8B5CF6' },
  { codigo: EnumCategoriaCalendario.pecados, descricao: 'Pecados', cor: '#EF4444' }
]
