import api from '../../utils/apiConector'

export async function getDados() {
  try {
    const res = await api.get('/meta/getDados')
    return res.data
  } catch (error) {
    throw error
  }
}
