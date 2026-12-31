import { MetaQuery } from '../../schema/metas-schema'
import { normalizarDadosMeta, validarRelacionamentos } from '../../utils/validacao'
import { metaInterface } from '../../interface/metaInterface'

export async function salvar(
  dados: metaInterface,
  meta_query = new MetaQuery(),
) {
  const meta = normalizarDadosMeta(dados)
  const todas = await meta_query.getDados()
  validarRelacionamentos(meta, todas)

  return await meta_query.salvar(meta)
}
