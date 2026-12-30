import { MetaQuery } from '../../schema/metas-schema'

export async function getDados(
  meta_query = new MetaQuery(),
) {
  return await meta_query.getDados()
}
