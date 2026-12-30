import api from '../../utils/apiConector'
import { despertadorInterface } from '../../src/interface/despertadorInterface'

export async function salvar(despertador: despertadorInterface) {
  try {
    const res = await api.post('/despertador/salvar', { despertador })
    return res.data
  } catch (error) {
    throw error
  }
}
