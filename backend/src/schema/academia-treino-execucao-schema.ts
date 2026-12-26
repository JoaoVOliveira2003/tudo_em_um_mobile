import { DataTypes } from "sequelize";
import { conecta } from "../config/conecta";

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
      type: DataTypes.DATEONLY,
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
);

export class AcademiaTreinoExecucaoQuery {
  schema() {
    return AcademiaTreinoExecucaoSchema;
  }
}
