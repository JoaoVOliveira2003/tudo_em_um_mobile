import api from '../../utils/apiConector'
import { academiaTreinoExecucaoInterface } from '@/interface/academiaTreinoExecucaoInterface'

export async function salvar(treino: academiaTreinoExecucaoInterface) {
  try {
    const res = await api.post('/academiaTreinoExecucao/salvar',{ treino })
    return res.data
  } catch (error) {
    throw error
  }
}
