import { DataTypes, Op } from "sequelize"
import { conecta } from "../config/conecta"
import { academiaTreinoExecucaoInterface } from "../interface/academiaTreinoExecucaoInterface"

export const AcademiaTreinoExecucaoSchema = conecta.define(
  "academia_treino_execucao",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    id_treino_dia: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "academia_treino_dia",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    },
    data: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    realizado: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    tableName: "academia_treino_execucao",
    timestamps: false,
  },
)

export class AcademiaTreinoExecucaoQuery {
  schema() {
    return AcademiaTreinoExecucaoSchema
  }

  async salvar(treinoDia: academiaTreinoExecucaoInterface) {
    const resultado = await AcademiaTreinoExecucaoSchema.create(treinoDia as any)
    return resultado.get({ plain: true })
  }

  async vericarExistenciaTreinoTipoHoje(treinoDia: academiaTreinoExecucaoInterface) {
    const total = await AcademiaTreinoExecucaoSchema.count({
      where: {
        data: { [Op.gte]: new Date().setHours(0, 0, 0, 0) },
        id_treino_dia: treinoDia.id_treino_dia
      }
    },)
    return total > 0
  }


  async finalizarRelatorio(id: number){
    const retorno = await AcademiaTreinoExecucaoSchema.update(
      { realizado: true},
      { where: {id}}
    )
  }

}
