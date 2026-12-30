
import { DataTypes } from "sequelize"
import { conecta } from "../config/conecta"
import { despertadorInterface } from "../interface/despertadorInterface"

export const DespertadorSchema = conecta.define(
  "despertador",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    horario: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    ativo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    id_dias_semana: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    vibrar: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    tableName: "despertador",
    timestamps: false,
  },
)

export class DespertadorQuery {
  schema() {
    return DespertadorSchema
  }

  async salvar(dados: Partial<despertadorInterface>) {
    const resultado = await DespertadorSchema.create(dados)

    return resultado.get({ plain: true })
  }

  async deletar(id: number) {
    return await DespertadorSchema.destroy({
      where: { id },
    })
  }

  async getDados() {
    const resultado = await DespertadorSchema.findAll()
    return resultado
  }

  async update(dados: Partial<despertadorInterface>) {
    await DespertadorSchema.update(
      dados,
      {
        where: {
          id: dados.id
         },
      },
    )
    return await this.getDados()
  }
}
