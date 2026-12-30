export type TipoJornada = 'pecado' | 'virtude'

export interface TipoPecadoVirtude {
  id: number
  nome: string
  descricao: string | null
}

export interface RegistroPecado {
  id: number
  pecado_tipo_id: number
  descricao: string | null
  ocorrido_em: string
  registrado_em: string
}

export interface RegistroVirtude {
  id: number
  virtude_tipo_id: number
  descricao: string | null
  data_inicio: string
}

export interface DadosJornada {
  pecado_tipos: TipoPecadoVirtude[]
  pecado_registros: RegistroPecado[]
  virtude_tipos: TipoPecadoVirtude[]
  virtude_registros: RegistroVirtude[]
}

export type RegistroEmEdicao =
  | { tipo: 'pecado'; registro: RegistroPecado }
  | { tipo: 'virtude'; registro: RegistroVirtude }

export interface DadosTipoJornada {
  nome: string
  descricao: string
}

export interface DadosRegistroJornada {
  tipo: TipoJornada
  tipoId: number
  descricao: string
  data: string
  hora?: string
}
