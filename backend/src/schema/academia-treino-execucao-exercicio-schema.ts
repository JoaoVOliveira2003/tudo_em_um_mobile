import { DataTypes } from "sequelize";
import { conecta } from "../config/conecta";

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
  },
  {
    tableName: "academia_treino_execucao_exercicio",
    timestamps: false,
  },
);

export class AcademiaTreinoExecucaoExercicioQuery {
  schema() {
    return AcademiaTreinoExecucaoExercicioSchema;
  }
}
