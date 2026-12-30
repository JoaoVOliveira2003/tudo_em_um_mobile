import { MetaQuery } from '../../schema/metas-schema'
import { metaInterface } from '../../interface/metaInterface'

export async function salvar(
  dados: metaInterface,
  meta_query = new MetaQuery(),
) {
  return await meta_query.salvar(dados)
}
