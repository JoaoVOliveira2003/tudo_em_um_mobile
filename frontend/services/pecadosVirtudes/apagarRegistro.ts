import type { TipoJornada } from '../../src/interface/pecadoVirtudeInterface'
import { carregarEstado, gravarEstado } from './armazenamentoLocal'

export async function apagarRegistro(
  tipo: TipoJornada,
  id: number
): Promise<void> {
  const estado = carregarEstado()
  const registros =
    tipo === 'pecado' ? estado.pecado_registros : estado.virtude_registros
  const indice = registros.findIndex(registro => registro.id === id)

  if (indice < 0) {
    throw new Error(
      'Registro não encontrado. Ele pode ter sido excluído em outra aba.'
    )
  }

  registros.splice(indice, 1)
  gravarEstado(estado)
}
