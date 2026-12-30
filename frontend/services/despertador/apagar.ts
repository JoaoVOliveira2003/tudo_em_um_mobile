import api from '../../utils/apiConector'

export async function apagar(id: number) {
  try {
    const res = await api.delete('/despertador/apagar', {data: { id }})
    return res.data
  } catch (error) {
    throw error
  }
}
