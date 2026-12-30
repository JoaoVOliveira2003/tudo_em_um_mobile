import type { TipoJornada } from '../../src/interface/pecadoVirtudeInterface'
import { carregarEstado, gravarEstado } from './armazenamentoLocal'

export async function apagarTipo(tipo: TipoJornada, id: number): Promise<void> {
  const estado = carregarEstado()
  const lista = tipo === 'pecado' ? estado.pecado_tipos : estado.virtude_tipos
  const indice = lista.findIndex(item => item.id === id)

  if (indice < 0) {
    throw new Error(
      'Tipo não encontrado. Ele pode ter sido excluído em outra aba.'
    )
  }

  lista.splice(indice, 1)

  if (tipo === 'pecado') {
    estado.pecado_registros = estado.pecado_registros.filter(
      registro => registro.pecado_tipo_id !== id
    )
  } else {
    estado.virtude_registros = estado.virtude_registros.filter(
      registro => registro.virtude_tipo_id !== id
    )
  }

  gravarEstado(estado)
}
