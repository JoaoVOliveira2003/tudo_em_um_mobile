export interface metaInterface {
  id?: number
  tipo_id: number
  titulo: string
  descricao?: string
  valor_objetivo: number
  meta_progresso: number
  data_inicio: string
  data_fim?: string
  concluida: boolean
}
