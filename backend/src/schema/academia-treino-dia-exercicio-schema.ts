import { DataTypes } from "sequelize";
import { conecta } from "../config/conecta";

export const AcademiaTreinoDiaExercicioSchema = conecta.define(
  "academia_treino_dia_exercicio",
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
      onDelete: "CASCADE",
    },
    id_exercicio: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "academia_exercicio",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    },
    serie: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    repeticao: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "academia_treino_dia_exercicio",
    timestamps: false,
  },
);

export class AcademiaTreinoDiaExercicioQuery {
  schema() {
    return AcademiaTreinoDiaExercicioSchema;
  }

  async getPoridTreinoDia(id_treino_dia: number) {
    return await AcademiaTreinoDiaExercicioSchema.findAll({
      attributes: ['id'],
      where: {
        id_treino_dia: id_treino_dia
      },
    raw: true
    })
  }
}
