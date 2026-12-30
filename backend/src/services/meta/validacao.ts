import { PeriodicidadeMetaLista } from '../../enum/EnumPeriodicidadeMeta'
import { TipoMetaLista } from '../../enum/EnumTipoMeta'
import { metaInterface } from '../../interface/metaInterface'

export class MetaErro extends Error {
  readonly status: number

  constructor(mensagem: string, status = 400) {
    super(mensagem)
    this.name = 'MetaErro'
    this.status = status
  }
}

const FORMATO_DATA = /^\d{4}-\d{2}-\d{2}$/
const VALOR_MAXIMO = 9_999_999_999.99
const TIPOS_VALIDOS = TipoMetaLista.map(item => item.codigo)
const PERIODICIDADES_VALIDAS = PeriodicidadeMetaLista.map(item => item.codigo)

function ehDataValida(data: string): boolean {
  if (!FORMATO_DATA.test(data)) return false

  const [ano, mes, dia] = data.split('-').map(Number)
  const dataVerificada = new Date(ano, mes - 1, dia)

  return (
    dataVerificada.getFullYear() === ano &&
    dataVerificada.getMonth() === mes - 1 &&
    dataVerificada.getDate() === dia
  )
}

function converterNumero(valor: unknown, mensagem: string): number {
  let numero: number

  if (typeof valor === 'number') {
    numero = valor
  } else if (typeof valor === 'string' && valor.trim() !== '') {
    numero = Number(valor.trim().replace(',', '.'))
  } else {
    throw new MetaErro(mensagem, 400)
  }

  if (!Number.isFinite(numero)) {
    throw new MetaErro(mensagem, 400)
  }

  return numero
}

function arredondar(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100
}

export function normalizarDadosMeta(
  entrada: unknown,
  id?: number,
): metaInterface {
  if (!entrada || typeof entrada !== 'object' || Array.isArray(entrada)) {
    throw new MetaErro('Dados da meta inválidos.', 400)
  }

  const dados = entrada as Record<string, unknown>

  if (dados.titulo !== undefined && typeof dados.titulo !== 'string') {
    throw new MetaErro('Informe um título válido para a meta.', 400)
  }

  const titulo = (dados.titulo as string | undefined)?.trim().replace(/\s+/g, ' ') ?? ''

  if (!titulo) {
    throw new MetaErro('Informe um título para a meta.', 400)
  }

  if (titulo.length > 150) {
    throw new MetaErro('O título da meta pode ter no máximo 150 caracteres.', 400)
  }

  if (
    dados.descricao !== undefined &&
    dados.descricao !== null &&
    typeof dados.descricao !== 'string'
  ) {
    throw new MetaErro('A descrição da meta precisa ser um texto.', 400)
  }

  const descricao =
    typeof dados.descricao === 'string' ? dados.descricao.trim() : ''

  if (descricao.length > 1000) {
    throw new MetaErro('A descrição da meta pode ter no máximo 1000 caracteres.', 400)
  }

  const tipoId = Number(dados.tipo_id)

  if (!Number.isInteger(tipoId) || !TIPOS_VALIDOS.includes(tipoId)) {
    throw new MetaErro('Selecione uma categoria válida para a meta.', 400)
  }

  const periodicidadeId =
    dados.periodicidade_id === undefined ||
    dados.periodicidade_id === null ||
    dados.periodicidade_id === ''
      ? 4
      : Number(dados.periodicidade_id)

  if (
    !Number.isInteger(periodicidadeId) ||
    !PERIODICIDADES_VALIDAS.includes(periodicidadeId)
  ) {
    throw new MetaErro('Selecione uma periodicidade válida para a meta.', 400)
  }

  const valorObjetivo = converterNumero(
    dados.valor_objetivo,
    'Informe um valor objetivo válido.',
  )

  if (valorObjetivo <= 0) {
    throw new MetaErro('O valor objetivo deve ser maior que zero.', 400)
  }

  if (valorObjetivo > VALOR_MAXIMO) {
    throw new MetaErro('O valor objetivo informado é grande demais.', 400)
  }

  const progresso =
    dados.meta_progresso === undefined ||
    dados.meta_progresso === null ||
    dados.meta_progresso === ''
      ? 0
      : converterNumero(dados.meta_progresso, 'Informe um progresso válido.')

  if (progresso < 0) {
    throw new MetaErro('O progresso não pode ser negativo.', 400)
  }

  if (progresso > VALOR_MAXIMO) {
    throw new MetaErro('O progresso informado é grande demais.', 400)
  }

  if (dados.data_inicio === undefined || dados.data_inicio === null) {
    throw new MetaErro('Informe a data de início da meta.', 400)
  }

  const dataInicio = String(dados.data_inicio).trim()

  if (!ehDataValida(dataInicio)) {
    throw new MetaErro('Informe uma data de início válida.', 400)
  }

  let dataFim: string | null = null

  if (
    dados.data_fim !== undefined &&
    dados.data_fim !== null &&
    String(dados.data_fim).trim() !== ''
  ) {
    dataFim = String(dados.data_fim).trim()

    if (!ehDataValida(dataFim)) {
      throw new MetaErro('Informe uma data de término válida.', 400)
    }

    if (dataFim < dataInicio) {
      throw new MetaErro(
        'A data de término não pode ser anterior à data de início.',
        400,
      )
    }
  }

  const concluida = dados.concluida ?? false

  if (typeof concluida !== 'boolean') {
    throw new MetaErro('Situação da meta inválida.', 400)
  }

  let idMetaPai: number | null = null

  if (
    dados.id_meta_pai !== undefined &&
    dados.id_meta_pai !== null &&
    dados.id_meta_pai !== '' &&
    dados.id_meta_pai !== 0
  ) {
    idMetaPai = Number(dados.id_meta_pai)

    if (!Number.isInteger(idMetaPai) || idMetaPai <= 0) {
      throw new MetaErro('Meta principal inválida.', 400)
    }
  }

  if (id !== undefined && idMetaPai === id) {
    throw new MetaErro('Uma meta não pode ser submeta dela mesma.', 400)
  }

  const meta: metaInterface = {
    tipo_id: tipoId,
    periodicidade_id: periodicidadeId,
    id_meta_pai: idMetaPai,
    titulo,
    descricao: descricao || null,
    valor_objetivo: arredondar(valorObjetivo),
    meta_progresso: arredondar(progresso),
    data_inicio: dataInicio,
    data_fim: dataFim,
    concluida,
  }

  if (id !== undefined) meta.id = id

  return meta
}

export function validarRelacionamentos(
  meta: metaInterface,
  todas: metaInterface[],
  idAtual?: number,
): void {
  if (meta.id_meta_pai === null || meta.id_meta_pai === undefined) return

  const pai = todas.find(item => Number(item.id) === Number(meta.id_meta_pai))

  if (!pai) {
    throw new MetaErro(
      'A meta principal escolhida não existe mais. Escolha outra ou deixe o vínculo em branco.',
      400,
    )
  }

  if (idAtual === undefined) return

  let atual: metaInterface | undefined = pai
  const visitados = new Set<number>()

  while (atual && atual.id !== undefined) {
    if (Number(atual.id) === Number(idAtual)) {
      throw new MetaErro(
        'Uma meta não pode ficar abaixo dela mesma ou de uma das suas submetas.',
        400,
      )
    }

    if (visitados.has(atual.id)) break
    visitados.add(atual.id)

    if (atual.id_meta_pai === null || atual.id_meta_pai === undefined) break

    atual = todas.find(item => Number(item.id) === Number(atual!.id_meta_pai))
  }
}
