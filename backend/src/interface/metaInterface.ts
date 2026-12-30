export interface metaInterface {
  id?: number
  id_meta_pai?: number | null
  tipo_id: number
  periodicidade_id: number
  titulo: string
  descricao?: string | null
  valor_objetivo: number
  meta_progresso: number
  data_inicio: string
  data_fim?: string | null
  concluida: boolean
}
