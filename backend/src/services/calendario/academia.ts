import { AcademiaTreinoDiaQuery } from '../../schema/academia-treino-dia-schema'

export async function getDadosCalendario(
  academia_treino_dia = new AcademiaTreinoDiaQuery(),
) {
  return await academia_treino_dia.getDadosCalendario()
}
