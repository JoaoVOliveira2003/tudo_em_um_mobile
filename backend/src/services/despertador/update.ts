import { DespertadorQuery } from '../../schema/despertador-schema'
import { despertadorInterface } from '../../interface/despertadorInterface'

export async function update(
  dados: Partial<despertadorInterface>,
  despertador_query = new DespertadorQuery(),
) {
  return await despertador_query.update(dados)
}
