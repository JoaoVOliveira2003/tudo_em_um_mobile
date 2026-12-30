import type {
  DadosRegistroJornada,
  RegistroPecado,
  RegistroVirtude,
  TipoJornada
} from '../../src/interface/pecadoVirtudeInterface'
import {
  montarDataHoraLocal,
  validarDataISO,
  validarHora
} from '../../src/utils/dataJornada'
import {
  carregarEstado,
  gravarEstado,
  normalizarDescricao
} from './armazenamentoLocal'

export type RegistroAtualizado = RegistroPecado | RegistroVirtude

export async function editarRegistro(
  tipo: TipoJornada,
  id: number,
  entrada: DadosRegistroJornada
): Promise<RegistroAtualizado> {
  const estado = carregarEstado()
  const descricao = normalizarDescricao(entrada.descricao)

  if (entrada.tipo !== tipo) {
    throw new Error(
      'Não é possível transformar um pecado em virtude, ou o contrário, ao editar.'
    )
  }

  if (!validarDataISO(entrada.data)) {
    throw new Error('Informe uma data válida para o registro.')
  }

  if (tipo === 'pecado') {
    const registro = estado.pecado_registros.find(item => item.id === id)

    if (!registro) {
      throw new Error(
        'Registro não encontrado. Ele pode ter sido excluído em outra aba.'
      )
    }

    if (!estado.pecado_tipos.some(item => item.id === entrada.tipoId)) {
      throw new Error(
        'O tipo de pecado escolhido não existe mais. Atualize a página e tente novamente.'
      )
    }

    const hora = entrada.hora ?? ''
    const ocorridoEm = montarDataHoraLocal(entrada.data, hora)

    if (!validarHora(hora) || !ocorridoEm) {
      throw new Error('Informe um horário válido para o registro.')
    }

    registro.pecado_tipo_id = entrada.tipoId
    registro.descricao = descricao
    registro.ocorrido_em = ocorridoEm.toISOString()

    gravarEstado(estado)
    return { ...registro }
  }

  const registro = estado.virtude_registros.find(item => item.id === id)

  if (!registro) {
    throw new Error(
      'Registro não encontrado. Ele pode ter sido excluído em outra aba.'
    )
  }

  if (!estado.virtude_tipos.some(item => item.id === entrada.tipoId)) {
    throw new Error(
      'O tipo de virtude escolhido não existe mais. Atualize a página e tente novamente.'
    )
  }

  registro.virtude_tipo_id = entrada.tipoId
  registro.descricao = descricao
  registro.data_inicio = entrada.data

  gravarEstado(estado)
  return { ...registro }
}
