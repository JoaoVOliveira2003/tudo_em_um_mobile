import { DataTypes, QueryTypes, Sequelize } from "sequelize"
import { conecta } from "../config/conecta"
import { AcademiaTreinoExecucaoSchema } from './academia-treino-execucao-schema'

export const AcademiaTreinoExecucaoExercicioSchema = conecta.define(
  "academia_treino_execucao_exercicio",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    id_treino_execucao: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "academia_treino_execucao",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    id_treino_dia_exercicio: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "academia_treino_dia_exercicio",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    },
    realizado: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    data: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: "academia_treino_execucao_exercicio",
    timestamps: false,
  },
)

export class AcademiaTreinoExecucaoExercicioQuery {
  schema() {
    return AcademiaTreinoExecucaoExercicioSchema
  }


  async salvarEmBulk(id: number, lista_exercicio: number[]) {
    const dados = lista_exercicio.map((id_exercicio) => ({
      id_treino_execucao: id,
      id_treino_dia_exercicio: id_exercicio
    }))

    return await AcademiaTreinoExecucaoExercicioSchema.bulkCreate(dados)
  }

  async getDadosTelaDeTreino(id_tipo_treino: number) {
    return await conecta.query(`
      select
          ate.id_treino_execucao,
          atc."data" ,
          ate.id AS id_execucao_exercicio,
          ate.realizado AS realizado,
          atde.id AS id_treino_dia_exercicio,
          atde.serie AS quantidade_series,
          atde.repeticao AS quantidade_repeticoes,
          ae.id AS id_exercicio,
          ae.nome AS nome_exercicio,
          ae.descricao AS descricao_exercicio,
          ae.caminho_gif AS gif_exercicio,
          att.id AS id_tipo_treino,
          att.nome AS nome_tipo_treino,
          atd.nome AS nome_treino_dia
      FROM academia_treino_execucao_exercicio ate
      INNER JOIN academia_treino_dia_exercicio atde ON ate.id_treino_dia_exercicio = atde.id
      INNER JOIN academia_exercicio ae ON ae.id = atde.id_exercicio
      INNER JOIN academia_tipo_treino att ON att.id = ae.id_academia_tipo_treino
      INNER JOIN academia_treino_dia atd ON atde.id_treino_dia = atd.id
      INNER JOIN academia_treino_execucao atc ON atc.id = ate.id_treino_execucao
      WHERE atc.data::DATE = CURRENT_DATE AND atc.id_treino_dia  = ${id_tipo_treino}
    `,
      {
        type: QueryTypes.SELECT,
      })
  }

  async atualizarStatus(id: number) {
    const retorno = await AcademiaTreinoExecucaoExercicioSchema.update(
      {
        realizado: Sequelize.literal('NOT realizado')
      },
      {
        where: { id },
      }
    )

    return retorno
  }
}
