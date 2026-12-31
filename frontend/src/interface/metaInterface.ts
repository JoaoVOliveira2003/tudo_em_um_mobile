export interface MetaInterface {
  id: number,
  id_meta_pai?: number | null
  titulo: string
  descricao?: string
  tipo_id: number | null
  periodicidade_id: number | null
  valor_objetivo: number | null
  meta_progresso: number
  data_inicio: string
  data_fim?: string | null
  concluida: boolean
}
