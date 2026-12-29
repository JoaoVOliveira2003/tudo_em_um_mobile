import { AcademiaTreinoExecucaoExercicioQuery } from '../../schema/academia-treino-execucao-exercicio-schema'

export async function atualizarStatusRealizado(
  id: number,
  academia_treino_execucao_exercicio_query = new AcademiaTreinoExecucaoExercicioQuery(),
) {
  return await academia_treino_execucao_exercicio_query.atualizarStatus(id)
}

