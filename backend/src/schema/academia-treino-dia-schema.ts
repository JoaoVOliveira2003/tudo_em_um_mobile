import { DataTypes, QueryTypes } from "sequelize"
import { conecta } from "../config/conecta"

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
)

export class AcademiaTreinoDiaQuery {
  schema() {
    return AcademiaTreinoDiaSchema
  }

  async getDadosTelaIncial() {
    return await conecta.query(`
    WITH ultimo_treino AS (
        SELECT atd.ordem FROM academia_treino_execucao ate
        INNER JOIN academia_treino_dia atd ON atd.id = ate.id_treino_dia
        WHERE ate.realizado = true
        ORDER BY ate.data DESC, ate.id DESC
        LIMIT 1
    ),

    proximo_treino AS (
        SELECT atd.id FROM academia_treino_dia atd
        WHERE atd.ativo = true
        ORDER BY (atd.ordem > COALESCE( (SELECT ordem FROM ultimo_treino), 0 )) DESC, atd.ordem
        LIMIT 1
    )

    SELECT
        atd.id AS id_tipo_treino_dia,
        atd.nome AS nome_tipo_treino_dia,
        atd.ordem AS order_tipo_treino_dia,
        (atd.id = (SELECT id FROM proximo_treino)) AS proximo_treino,
        json_agg(
            json_build_object(
                'id_treino_dia_exercicio', atde.id,
                'qtde_serie', atde.serie,
                'qtde_repeticao', atde.repeticao,
                'id_exercicio', ae.id,
                'nome_exercicio', ae.nome,
                'descricao_exercicio', ae.descricao,
                'caminho_gif_exercicio', ae.caminho_gif,
                'id_tipo_treino', att.id,
                'nome_tipo_treino', att.nome
            )
        ) AS exercicios
    FROM academia_treino_dia atd
    INNER JOIN academia_treino_dia_exercicio atde ON atd.id = atde.id_treino_dia
    INNER JOIN academia_exercicio ae ON ae.id = atde.id_exercicio
    INNER JOIN academia_tipo_treino att ON att.id = ae.id_academia_tipo_treino
    WHERE atd.ativo = true AND ae.ativo = true AND att.ativo = true
    GROUP BY atd.id, atd.nome, atd.ordem
    ORDER BY atd.ordem
  `,
      {
        type: QueryTypes.SELECT,
      })
  }

  async getDadosCalendario() {
    return await conecta.query(
      `SELECT
      atd.id,
      2 AS categoria,
      atd.nome AS titulo,
      atd.cor,
      ate."data"
    FROM academia_treino_dia atd
    INNER JOIN academia_treino_execucao ate
      ON ate.id_treino_dia = atd.id`,
      {
        type: QueryTypes.SELECT,
      }
    )
  }

}
