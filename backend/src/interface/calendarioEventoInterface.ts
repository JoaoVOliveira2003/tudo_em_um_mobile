import { EnumCategoriaCalendario } from '../enum/EnumCategoriaCalendario'

export interface CalendarioEventoInterface {
  id: number
  data?: string
  diasSemana?: number[]
  categoria: EnumCategoriaCalendario
  titulo: string
  descricao?: string
  horario?: string
  cor: string
}
