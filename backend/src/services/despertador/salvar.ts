import { DespertadorQuery } from '../../schema/despertador-schema'
import { despertadorInterface } from '../../interface/despertadorInterface'

export async function salvar(
  dados: despertadorInterface,
  despertador_query = new DespertadorQuery(),
) {
  return await despertador_query.salvar(dados)
}
