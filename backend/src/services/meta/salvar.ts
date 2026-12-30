import { MetaQuery } from '../../schema/metas-schema'
import { normalizarDadosMeta, validarRelacionamentos } from './validacao'

export async function salvar(
  dados: unknown,
  meta_query = new MetaQuery(),
) {
  const meta = normalizarDadosMeta(dados)
  const todas = await meta_query.getDados()

  validarRelacionamentos(meta, todas)

  return await meta_query.salvar(meta)
}
