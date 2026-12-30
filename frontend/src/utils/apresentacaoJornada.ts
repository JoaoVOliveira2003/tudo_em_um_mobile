import type { TipoJornada } from '../interface/pecadoVirtudeInterface'

const MESES_CURTOS = [
  'jan.',
  'fev.',
  'mar.',
  'abr.',
  'mai.',
  'jun.',
  'jul.',
  'ago.',
  'set.',
  'out.',
  'nov.',
  'dez.'
]

const ICONES_PECADO: Array<[string, string]> = [
  ['soberba', 'workspace_premium'],
  ['orgulho', 'workspace_premium'],
  ['vaidade', 'workspace_premium'],
  ['avareza', 'savings'],
  ['ganancia', 'savings'],
  ['mesquinhez', 'savings'],
  ['luxuria', 'favorite'],
  ['desejo', 'favorite'],
  ['inveja', 'visibility'],
  ['ciume', 'visibility'],
  ['gula', 'restaurant'],
  ['comida', 'restaurant'],
  ['ira', 'local_fire_department'],
  ['raiva', 'local_fire_department'],
  ['preguica', 'bedtime'],
  ['acidia', 'bedtime'],
  ['procrastinacao', 'bedtime']
]

const ICONES_VIRTUDE: Array<[string, string]> = [
  ['humildade', 'self_improvement'],
  ['simplicidade', 'self_improvement'],
  ['generosidade', 'volunteer_activism'],
  ['partilha', 'volunteer_activism'],
  ['doacao', 'volunteer_activism'],
  ['castidade', 'spa'],
  ['pureza', 'spa'],
  ['caridade', 'favorite'],
  ['compaixao', 'favorite'],
  ['amor', 'favorite'],
  ['temperanca', 'balance'],
  ['equilibrio', 'balance'],
  ['moderacao', 'balance'],
  ['paciencia', 'hourglass_bottom'],
  ['serenidade', 'hourglass_bottom'],
  ['diligencia', 'bolt'],
  ['disciplina', 'bolt'],
  ['foco', 'bolt']
]

export function normalizarTexto(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
}

export function iconeDoTipo(nome: string, tipo: TipoJornada): string {
  const chave = normalizarTexto(nome)
  const mapa = tipo === 'pecado' ? ICONES_PECADO : ICONES_VIRTUDE
  const porPalavraOuInicio = mapa.find(
    ([termo]) =>
      chave === termo ||
      chave.startsWith(`${termo} `) ||
      chave.endsWith(` ${termo}`) ||
      chave.includes(` ${termo} `)
  )

  if (porPalavraOuInicio) return porPalavraOuInicio[1]

  const porTrecho = mapa.find(
    ([termo]) => termo.length >= 5 && chave.includes(termo)
  )

  if (porTrecho) return porTrecho[1]

  return tipo === 'pecado' ? 'flag' : 'star'
}

export function capitalizar(texto: string): string {
  if (!texto) return texto
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

export function descreverPeriodo(data: Date): string {
  const periodo = data.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric'
  })
  return capitalizar(periodo)
}

export function formatarDataCurta(data: Date, referencia = new Date()): string {
  const dia = String(data.getDate()).padStart(2, '0')
  const mes = MESES_CURTOS[data.getMonth()]
  const mesmoAno = data.getFullYear() === referencia.getFullYear()

  return mesmoAno
    ? `${dia} de ${mes}`
    : `${dia} de ${mes} de ${data.getFullYear()}`
}

export function rotuloDiaRelativo(data: Date, referencia = new Date()): string {
  const diferenca =
    (Date.UTC(
      referencia.getFullYear(),
      referencia.getMonth(),
      referencia.getDate()
    ) -
      Date.UTC(data.getFullYear(), data.getMonth(), data.getDate())) /
    86_400_000

  if (diferenca === 0) return 'Hoje'
  if (diferenca === 1) return 'Ontem'

  return formatarDataCurta(data, referencia)
}
