import { DespertadorQuery } from '../../schema/despertador-schema'

export async function deletar(
  id: number,
  despertador_query = new DespertadorQuery(),
) {
  return await despertador_query.deletar(id)
}
