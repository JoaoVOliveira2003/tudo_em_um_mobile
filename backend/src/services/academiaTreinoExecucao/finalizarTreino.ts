import { AcademiaTreinoExecucaoQuery } from '../../schema/academia-treino-execucao-schema'

export async function finalizarStatusRealizado(
  id: number,
  academia_treino_execucao_query = new AcademiaTreinoExecucaoQuery(),
) {
  return await academia_treino_execucao_query.finalizarRelatorio(id)
}

