import { DataTypes } from 'sequelize'
import { conecta } from '../config/conecta'
import { metaInterface } from '../interface/metaInterface'

const MetaSchema = conecta.define(
  'meta',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    id_meta_pai: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    tipo_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    periodicidade_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 4,
    },
    titulo: {
      type: DataTypes.STRING(150),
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
  },
  {
    tableName: 'meta',
    timestamps: false,
  },
)

export class MetaQuery {
  async getDados(): Promise<metaInterface[]> {
    const resultado = await MetaSchema.findAll({
      order: [['id', 'ASC']],
      raw: true,
    })

    return resultado as unknown as metaInterface[]
  }

  async getPorId(id: number): Promise<metaInterface | null> {
    const resultado = await MetaSchema.findByPk(id, { raw: true })

    return resultado as unknown as metaInterface | null
  }

  async salvar(dados: Partial<metaInterface>): Promise<metaInterface> {
    const resultado = await MetaSchema.create(dados)
    return resultado.get({ plain: true }) as metaInterface
  }

  async editar(dados: metaInterface): Promise<metaInterface | null> {
    const { id, ...campos } = dados

    await MetaSchema.update(campos, {
      where: {
        id,
      },
    })

    return await this.getPorId(id!)
  }

  async apagar(id: number) {
    return await conecta.transaction(async transaction => {
      // Submetas viram metas principais em vez de serem apagadas junto.
      await MetaSchema.update(
        { id_meta_pai: null },
        { where: { id_meta_pai: id }, transaction },
      )

      return await MetaSchema.destroy({
        where: { id },
        transaction,
      })
    })
  }
}

export default new MetaQuery()
