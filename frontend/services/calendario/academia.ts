import api from '../../utils/apiConector'

export async function getCalendarioAcademia() {
  try {
    const res = await api.get('/calendario/academia')
    return res.data
  } catch (error) {
    throw error
  }
}
