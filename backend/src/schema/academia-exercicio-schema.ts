import { DataTypes } from "sequelize";
import { conecta } from "../config/conecta";

export const AcademiaExercicioSchema = conecta.define(
  "academia_exercicio",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nome: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    descricao: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    caminho_gif: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    ativo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    id_academia_tipo_treino: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "academia_tipo_treino",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    },
  },
  {
    tableName: "academia_exercicio",
    timestamps: false,
  },
);

export class AcademiaExercicioQuery {
  schema() {
    return AcademiaExercicioSchema;
  }
}
