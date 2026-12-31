import api from '../../utils/apiConector'
import { despertadorInterface } from '../../src/interface/despertadorInterface'

export async function editar(despertador: despertadorInterface) {
  try {
    const res = await api.post('/despertador/editar', { despertador })
    return res.data
  } catch (error) {
    throw error
  }
}
