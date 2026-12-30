const FORMATO_DATA_ISO = /^\d{4}-\d{2}-\d{2}$/
const FORMATO_HORA = /^([01]\d|2[0-3]):[0-5]\d$/

export function formatarDataLocal(data: Date): string {
  const ano = data.getFullYear()
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')

  return `${ano}-${mes}-${dia}`
}

export function formatarHoraLocal(data: Date): string {
  const hora = String(data.getHours()).padStart(2, '0')
  const minuto = String(data.getMinutes()).padStart(2, '0')

  return `${hora}:${minuto}`
}

export function validarDataISO(data: string): boolean {
  if (!FORMATO_DATA_ISO.test(data)) return false

  const [ano, mes, dia] = data.split('-').map(Number)
  const verificacao = new Date(ano, mes - 1, dia)

  return (
    verificacao.getFullYear() === ano &&
    verificacao.getMonth() === mes - 1 &&
    verificacao.getDate() === dia
  )
}

export function validarHora(hora: string): boolean {
  return FORMATO_HORA.test(hora)
}

export function montarDataHoraLocal(data: string, hora: string): Date | null {
  if (!validarDataISO(data) || !validarHora(hora)) return null

  const [ano, mes, dia] = data.split('-').map(Number)
  const [horas, minutos] = hora.split(':').map(Number)
  const resultado = new Date(ano, mes - 1, dia, horas, minutos, 0, 0)

  if (
    resultado.getFullYear() !== ano ||
    resultado.getMonth() !== mes - 1 ||
    resultado.getDate() !== dia ||
    resultado.getHours() !== horas ||
    resultado.getMinutes() !== minutos
  ) {
    return null
  }

  return resultado
}

export function estaNoMes(data: Date, referencia: Date): boolean {
  return (
    data.getFullYear() === referencia.getFullYear() &&
    data.getMonth() === referencia.getMonth()
  )
}
