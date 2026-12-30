
import { DataTypes } from 'sequelize'
import { conecta } from "../config/conecta"
import { metaInterface } from '../interface/metaInterface'

const MetaSchema = conecta.define('meta', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  tipo_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descricao: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  valor_objetivo: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
  },
  meta_progresso: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0,
  },
  data_inicio: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  data_fim: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  concluida: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
}, {
  tableName: 'meta',
  timestamps: false,
})

export class MetaQuery {

  async getDados() {
    return await MetaSchema.findAll()
  }

  async getPorId(id: number) {
    return await MetaSchema.findByPk(id)
  }

  async salvar(dados: Partial<metaInterface>) {
    const resultado = await MetaSchema.create(dados)
    return resultado.get({ plain: true })
  }

  async editar(dados: metaInterface) {
    await MetaSchema.update(dados, {
      where: {
        id: dados.id
      }
    })

    return await this.getPorId(dados.id!)
  }

  async apagar(id: number) {
    return await MetaSchema.destroy({
      where: {
        id
      }
    })
  }
}

export default new MetaQuery()
