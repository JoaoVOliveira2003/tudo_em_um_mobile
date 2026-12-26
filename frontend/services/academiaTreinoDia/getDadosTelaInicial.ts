import api from '../../utils/apiConector'

export async function getDadosTelaInicial() {
  try {
    const res = await api.get('/academiaTreinoDias/getDadosCompletosTelaInicial')
    return res.data
  } catch (error) {
    console.error('4 - Erro na requisição:', error)
    throw error
  }
}
