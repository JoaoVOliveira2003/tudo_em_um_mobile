import api from '../../utils/apiConector'
import { MetaInterface } from '../../src/interface/metaInterface'

export async function editar(meta: MetaInterface) {
  try {
    const res = await api.post('/meta/editar', { meta })
    return res.data
  } catch (error) {
    throw error
  }
}
