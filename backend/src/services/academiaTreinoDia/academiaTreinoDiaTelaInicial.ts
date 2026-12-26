import { AcademiaTreinoDiaQuery } from "../../schema/academia-treino-dia-schema"

export async function getTodosDadosTelaIncial(
  academia_treino_dia_query = new AcademiaTreinoDiaQuery(),
) {
  const contato = await academia_treino_dia_query.getDadosTelaIncial()
  return contato;
}
