import api from '../../utils/apiConector'
import { MetaInterface } from '../../src/interface/metaInterface'

export async function salvar(meta: MetaInterface) {
  try {
    const res = await api.post('/meta/salvar', { meta })
    return res.data
  } catch (error) {
    throw error
  }
}
