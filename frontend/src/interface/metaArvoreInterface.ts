export interface metaArvoreInterface {
  id: number
  id_meta_pai?: number | null
  titulo: string
  descricao?: string
  categoria: string
  periodicidade: string
  valor_objetivo: number | null
  meta_progresso: number
  data_inicio: string
  data_fim?: string | null
  concluida: boolean
  filhas: metaArvoreInterface[]
}
