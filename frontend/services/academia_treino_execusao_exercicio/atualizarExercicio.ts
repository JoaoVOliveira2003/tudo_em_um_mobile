import api from '../../utils/apiConector'

export async function atualizarExercicio(id: number) {
  try {
    const res = await api.post(`academiaTreinoExecucaoExercicio/atualizarExercicio`,{ id })
    return res.data
  } catch (error) {
    throw error
  }
}
