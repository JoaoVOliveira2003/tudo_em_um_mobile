import type { DadosJornada } from '../../src/interface/pecadoVirtudeInterface'
import { carregarEstado } from './armazenamentoLocal'

export async function getDados(): Promise<DadosJornada> {
  return carregarEstado()
}
