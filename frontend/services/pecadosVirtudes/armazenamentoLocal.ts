import type {
  DadosJornada,
  RegistroPecado,
  RegistroVirtude,
  TipoPecadoVirtude
} from '../../src/interface/pecadoVirtudeInterface'
import { criarEstadoInicial } from './tiposPadrao'

const CHAVE_ARMAZENAMENTO = 'mobile:jornada-pecados-virtudes:v1'
const VERSAO_ESQUEMA = 1

interface EstadoArmazenado extends DadosJornada {
  versao: number
}

function ehObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null
}

function ehTipoValido(valor: unknown): valor is TipoPecadoVirtude {
  if (!ehObjeto(valor)) return false

  return (
    typeof valor.id === 'number' &&
    typeof valor.nome === 'string' &&
    (valor.descricao === null || typeof valor.descricao === 'string')
  )
}

function ehRegistroPecadoValido(valor: unknown): valor is RegistroPecado {
  if (!ehObjeto(valor)) return false

  return (
    typeof valor.id === 'number' &&
    typeof valor.pecado_tipo_id === 'number' &&
    (valor.descricao === null || typeof valor.descricao === 'string') &&
    typeof valor.ocorrido_em === 'string' &&
    typeof valor.registrado_em === 'string'
  )
}

function ehRegistroVirtudeValido(valor: unknown): valor is RegistroVirtude {
  if (!ehObjeto(valor)) return false

  return (
    typeof valor.id === 'number' &&
    typeof valor.virtude_tipo_id === 'number' &&
    (valor.descricao === null || typeof valor.descricao === 'string') &&
    typeof valor.data_inicio === 'string'
  )
}

function ehEstadoValido(valor: unknown): valor is EstadoArmazenado {
  if (!ehObjeto(valor) || valor.versao !== VERSAO_ESQUEMA) return false

  return (
    Array.isArray(valor.pecado_tipos) &&
    valor.pecado_tipos.every(ehTipoValido) &&
    Array.isArray(valor.pecado_registros) &&
    valor.pecado_registros.every(ehRegistroPecadoValido) &&
    Array.isArray(valor.virtude_tipos) &&
    valor.virtude_tipos.every(ehTipoValido) &&
    Array.isArray(valor.virtude_registros) &&
    valor.virtude_registros.every(ehRegistroVirtudeValido)
  )
}

function obterArmazenamento(): Storage {
  if (typeof window === 'undefined' || !window.localStorage) {
    throw new Error(
      'O armazenamento local não está disponível neste dispositivo. Verifique se o navegador permite salvar dados do site.'
    )
  }

  return window.localStorage
}

export function carregarEstado(): DadosJornada {
  const armazenamento = obterArmazenamento()
  let conteudo: string | null

  try {
    conteudo = armazenamento.getItem(CHAVE_ARMAZENAMENTO)
  } catch {
    throw new Error(
      'Não foi possível acessar os dados salvos. Verifique as permissões de armazenamento do navegador.'
    )
  }

  if (conteudo === null) {
    const estadoInicial = criarEstadoInicial()
    gravarEstado(estadoInicial)
    return estadoInicial
  }

  let analisado: unknown

  try {
    analisado = JSON.parse(conteudo)
  } catch {
    throw new Error(
      'Os dados do seu diário estão corrompidos e não puderam ser lidos. Nenhum registro foi alterado.'
    )
  }

  if (!ehEstadoValido(analisado)) {
    throw new Error(
      'Os dados do seu diário estão em um formato inesperado. Nenhum registro foi alterado.'
    )
  }

  return {
    pecado_tipos: analisado.pecado_tipos,
    pecado_registros: analisado.pecado_registros,
    virtude_tipos: analisado.virtude_tipos,
    virtude_registros: analisado.virtude_registros
  }
}

export function gravarEstado(dados: DadosJornada): void {
  try {
    obterArmazenamento().setItem(
      CHAVE_ARMAZENAMENTO,
      JSON.stringify({ versao: VERSAO_ESQUEMA, ...dados })
    )
  } catch {
    throw new Error(
      'Não foi possível salvar os dados. Verifique se há espaço disponível no dispositivo e tente novamente.'
    )
  }
}

export function proximoId(itens: Array<{ id: number }>): number {
  return itens.reduce((maiorId, item) => Math.max(maiorId, item.id), 0) + 1
}

export function normalizarDescricao(
  valor: string | null | undefined
): string | null {
  const texto = (valor ?? '').trim()
  return texto ? texto : null
}

export function normalizarNome(valor: string): string {
  return valor.trim().replace(/\s+/g, ' ')
}

export function chaveComparacao(valor: string): string {
  return valor
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
}

export function validarNomeTipo(nome: string): void {
  if (nome.length < 2) {
    throw new Error('Use pelo menos 2 caracteres no nome do tipo.')
  }

  if (nome.length > 60) {
    throw new Error('O nome do tipo pode ter no máximo 60 caracteres.')
  }
}

export function validarDescricaoTipo(descricao: string | null): void {
  if (descricao && descricao.length > 180) {
    throw new Error('A descrição do tipo pode ter no máximo 180 caracteres.')
  }
}
