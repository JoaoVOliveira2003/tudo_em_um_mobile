import { Request, Response } from 'express'
import { deletar } from "../services/meta/deletar"
import { getDados } from "../services/meta/getDados"
import { salvar } from "../services/meta/salvar"
import { update } from "../services/meta/update"

export namespace metaController {
  export async function salvarMeta(req: Request, res: Response) {
    try {
      const dados = await salvar(req.body.meta)
      return res.json(dados)
    } catch (error) {
      console.error("Erro ao salvar meta:", error)
      return res.status(500).json({ erro: "Erro ao salvar meta" })
    }
  }

  export async function deletarMeta(req: Request, res: Response) {
    try {
      const retorno = await deletar(req.body.id)
      return res.json(retorno)
    } catch (error) {
      console.error("Erro ao deletar meta:", error)
      return res.status(500).json({ erro: "Erro ao deletar meta" })
    }
  }

  export async function getMeta(req: Request, res: Response) {
    try {
      const dados = await getDados()
      return res.json(dados)
    } catch (error) {
      console.error("Erro ao buscar metas:", error)
      return res.status(500).json({ erro: "Erro ao buscar metas" })
    }
  }

  export async function updateMeta(req: Request, res: Response) {
    try {
      const dados = await update(req.body.meta)
      return res.json(dados)
    } catch (error) {
      console.error("Erro ao atualizar meta:", error)
      return res.status(500).json({ erro: "Erro ao atualizar meta" })
    }
  }
}
