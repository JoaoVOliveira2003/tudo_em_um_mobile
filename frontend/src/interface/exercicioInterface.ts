export interface ExercicioInterface {
  id_treino_execucao?: number
  id_execucao_exercicio?: number
  realizado?: boolean
  quantidade_series?: number
  quantidade_repeticoes?: number
  nome_exercicio?: string
  descricao_exercicio?: string | null
  gif_exercicio?: string | null
  nome_tipo_treino?: string
  nome_treino_dia?: string
  id_treino_dia_exercicio?: number
  qtde_serie?: number
  qtde_repeticao?: number
}
