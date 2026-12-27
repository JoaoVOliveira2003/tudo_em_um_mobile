import {ExercicioInterface} from "./exercicioInterface"

export interface TreinoDiaInterface {
  id_tipo_treino_dia: number
  nome_tipo_treino_dia: string
  proximo_treino: boolean
  exercicios: ExercicioInterface[]
}
