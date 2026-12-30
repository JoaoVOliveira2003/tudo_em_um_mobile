import type {
  DadosRegistroJornada,
  RegistroPecado,
  RegistroVirtude
} from '../../src/interface/pecadoVirtudeInterface'
import {
  montarDataHoraLocal,
  validarDataISO,
  validarHora
} from '../../src/utils/dataJornada'
import {
  carregarEstado,
  gravarEstado,
  normalizarDescricao,
  proximoId
} from './armazenamentoLocal'

export type RegistroCriado = RegistroPecado | RegistroVirtude

export async function criarRegistro(
  entrada: DadosRegistroJornada
): Promise<RegistroCriado> {
  const estado = carregarEstado()
  const descricao = normalizarDescricao(entrada.descricao)

  if (!validarDataISO(entrada.data)) {
    throw new Error('Informe uma data válida para o registro.')
  }

  if (entrada.tipo === 'pecado') {
    const tipoExiste = estado.pecado_tipos.some(
      tipo => tipo.id === entrada.tipoId
    )

    if (!tipoExiste) {
      throw new Error(
        'O tipo de pecado escolhido não existe mais. Atualize a página e tente novamente.'
      )
    }

    const hora = entrada.hora ?? ''
    const ocorridoEm = montarDataHoraLocal(entrada.data, hora)

    if (!validarHora(hora) || !ocorridoEm) {
      throw new Error('Informe um horário válido para o registro.')
    }

    const registro: RegistroPecado = {
      id: proximoId(estado.pecado_registros),
      pecado_tipo_id: entrada.tipoId,
      descricao,
      ocorrido_em: ocorridoEm.toISOString(),
      registrado_em: new Date().toISOString()
    }

    estado.pecado_registros.push(registro)
    gravarEstado(estado)
    return { ...registro }
  }

  const tipoExiste = estado.virtude_tipos.some(
    tipo => tipo.id === entrada.tipoId
  )

  if (!tipoExiste) {
    throw new Error(
      'O tipo de virtude escolhido não existe mais. Atualize a página e tente novamente.'
    )
  }

  const registro: RegistroVirtude = {
    id: proximoId(estado.virtude_registros),
    virtude_tipo_id: entrada.tipoId,
    descricao,
    data_inicio: entrada.data
  }

  estado.virtude_registros.push(registro)
  gravarEstado(estado)
  return { ...registro }
}
