import { MetaQuery } from '../../schema/metas-schema'
import { metaInterface } from '../../interface/metaInterface'

export async function update(
  dados: metaInterface,
  meta_query = new MetaQuery(),
) {
  return await meta_query.editar(dados)
}
