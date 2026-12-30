import { MetaQuery } from '../../schema/metas-schema'

export async function deletar(
  id: number,
  meta_query = new MetaQuery(),
) {
  return await meta_query.apagar(id)
}
