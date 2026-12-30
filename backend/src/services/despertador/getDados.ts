import { DespertadorQuery } from '../../schema/despertador-schema'

export async function getDados(
  despertador_query = new DespertadorQuery(),
) {
  return await despertador_query.getDados()
}
