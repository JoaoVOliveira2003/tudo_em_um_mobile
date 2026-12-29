import api from '../../utils/apiConector'

export async function getDadosTelaInicial() {
  try {
    const res = await api.get('/academiaTreinoDias/getDadosCompletosTelaInicial')
    return res.data
  } catch (error) {
    throw error
  }
}
