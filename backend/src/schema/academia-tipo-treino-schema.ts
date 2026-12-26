import { DataTypes } from "sequelize";
import { conecta } from "../config/conecta";

export const AcademiaTipoTreinoSchema = conecta.define(
  "academia_tipo_treino",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nome: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    descricao: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    ativo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "academia_tipo_treino",
    timestamps: false,
  },
);

export class AcademiaTipoTreinoQuery {
  schema() {
    return AcademiaTipoTreinoSchema;
  }
}
