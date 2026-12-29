import { AcademiaTreinoExecucaoQuery } from '../../schema/academia-treino-execucao-schema'
import { AcademiaTreinoDiaExercicioQuery } from '../../schema/academia-treino-dia-exercicio-schema'
import { academiaTreinoExecucaoInterface } from '../../interface/academiaTreinoExecucaoInterface'
import { AcademiaTreinoExecucaoExercicioQuery } from '../../schema/academia-treino-execucao-exercicio-schema'

export async function salvar(
  treino: academiaTreinoExecucaoInterface,
  academia_treino_execucao_query = new AcademiaTreinoExecucaoQuery(),
  academia_treino_dia_exercicio_query = new AcademiaTreinoDiaExercicioQuery(),
  academia_treino_dia_execucao_exercicio_query = new AcademiaTreinoExecucaoExercicioQuery(),
) {

if (!(await academia_treino_execucao_query.vericarExistenciaTreinoTipoHoje(treino))) {
    const treino_Execucao = await academia_treino_execucao_query.salvar(treino)
    const lista_id_tipos = await academia_treino_dia_exercicio_query.getPoridTreinoDia(treino.id_treino_dia as number)
    await academia_treino_dia_execucao_exercicio_query.salvarEmBulk(treino_Execucao.id,lista_id_tipos.map(item => (item as any).id as number)    )
  }

  return await academia_treino_dia_execucao_exercicio_query.getDadosTelaDeTreino(treino.id_treino_dia as number)
}

