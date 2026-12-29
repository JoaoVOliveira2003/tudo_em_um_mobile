import api from '../../utils/apiConector'

export async function finalizarTreino(id: number) {
  try {
    const res = await api.post('academiaTreinoExecucao/finalizarTreino/', { id })
    return res.data
  } catch (error) {
    throw error
  }
}
