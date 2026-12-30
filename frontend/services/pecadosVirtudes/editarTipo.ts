import type {
  DadosTipoJornada,
  TipoJornada,
  TipoPecadoVirtude
} from '../../src/interface/pecadoVirtudeInterface'
import {
  carregarEstado,
  chaveComparacao,
  gravarEstado,
  normalizarDescricao,
  normalizarNome,
  validarDescricaoTipo,
  validarNomeTipo
} from './armazenamentoLocal'

export async function editarTipo(
  tipo: TipoJornada,
  id: number,
  entrada: DadosTipoJornada
): Promise<TipoPecadoVirtude> {
  const estado = carregarEstado()
  const lista = tipo === 'pecado' ? estado.pecado_tipos : estado.virtude_tipos
  const item = lista.find(elemento => elemento.id === id)

  if (!item) {
    throw new Error(
      'Tipo não encontrado. Ele pode ter sido excluído em outra aba.'
    )
  }

  const nome = normalizarNome(entrada.nome ?? '')
  const descricao = normalizarDescricao(entrada.descricao)

  validarNomeTipo(nome)
  validarDescricaoTipo(descricao)

  const duplicado = lista.some(
    outro =>
      outro.id !== id && chaveComparacao(outro.nome) === chaveComparacao(nome)
  )

  if (duplicado) {
    throw new Error(`Já existe um tipo chamado “${nome}”. Escolha outro nome.`)
  }

  item.nome = nome
  item.descricao = descricao

  gravarEstado(estado)
  return { ...item }
}
