import { Request, Response } from 'express'
import { deletar } from "../services/despertador/deletar"
import { getDados } from "../services/despertador/getDados"
import { salvar } from "../services/despertador/salvar"
import { update } from "../services/despertador/update"

export namespace despertadorController {
  export async function salvarDespertador(req: Request, res: Response) {
    try {
      const dados = await salvar(req.body.despertador)
      return res.json(dados)
    } catch (error) {
      console.error("Erro ao buscar contato:", error)
      return res.status(500).json({ erro: "Erro ao buscar contato" })
    }
  }

  export async function deletarDespertador(req: Request, res: Response) {
    try {
      const retorno = await deletar(req.body.id)
      return res.json(retorno)
    } catch (error) {
      console.error("Erro ao buscar contato:", error)
      return res.status(500).json({ erro: "Erro ao buscar contato" })
    }
  }

    export async function getDespertador(req: Request, res: Response) {
    try {
      const dados = await getDados()
      return res.json(dados)
    } catch (error) {
      console.error("Erro ao buscar contato:", error)
      return res.status(500).json({ erro: "Erro ao buscar contato" })
    }
  }

    export async function updateDespertador(req: Request, res: Response) {
    try {
      const dados = await update(req.body.despertador)
      return res.json(dados)
    } catch (error) {
      console.error("Erro ao buscar contato:", error)
      return res.status(500).json({ erro: "Erro ao buscar contato" })
    }
  }


}
