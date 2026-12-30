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
  proximoId,
  validarDescricaoTipo,
  validarNomeTipo
} from './armazenamentoLocal'

export async function salvarTipo(
  tipo: TipoJornada,
  entrada: DadosTipoJornada
): Promise<TipoPecadoVirtude> {
  const estado = carregarEstado()
  const nome = normalizarNome(entrada.nome ?? '')
  const descricao = normalizarDescricao(entrada.descricao)
  const lista = tipo === 'pecado' ? estado.pecado_tipos : estado.virtude_tipos

  validarNomeTipo(nome)
  validarDescricaoTipo(descricao)

  const duplicado = lista.some(
    item => chaveComparacao(item.nome) === chaveComparacao(nome)
  )

  if (duplicado) {
    throw new Error(`Já existe um tipo chamado “${nome}”. Escolha outro nome.`)
  }

  const novoTipo: TipoPecadoVirtude = {
    id: proximoId(lista),
    nome,
    descricao
  }

  lista.push(novoTipo)
  gravarEstado(estado)
  return { ...novoTipo }
}
