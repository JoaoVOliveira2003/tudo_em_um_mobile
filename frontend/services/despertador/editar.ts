import api from '../../utils/apiConector'
import { DespertadorInterface } from '../../src/interface/despertadorInterface'

export async function editar(despertador: DespertadorInterface) {
  try {
    const res = await api.post('/despertador/editar', {despertador})
    return res.data
  } catch (error) {
    throw error
  }
}
