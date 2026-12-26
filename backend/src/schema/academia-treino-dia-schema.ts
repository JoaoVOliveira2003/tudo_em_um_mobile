import { DataTypes } from "sequelize";
import { conecta } from "../config/conecta";

export const AcademiaTreinoDiaSchema = conecta.define(
  "academia_treino_dia",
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
    ativo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    ordem: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "academia_treino_dia",
    timestamps: false,
  },
);

export class AcademiaTreinoDiaQuery {
  schema() {
    return AcademiaTreinoDiaSchema;
  }

  async getDadosTelaIncial() {
    return await AcademiaTreinoDiaSchema.findAll()
  }
}
