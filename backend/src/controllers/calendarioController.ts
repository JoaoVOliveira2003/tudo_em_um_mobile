import { Request, Response } from 'express'
import { getDadosCalendario } from "../services/calendario/academia"

export namespace calendarioController {
    export async function academia(req: Request, res: Response) {
    try {
      const dados = await getDadosCalendario()
      return res.json(dados)
    } catch (error) {
      console.error("Erro ao buscar contato:", error)
      return res.status(500).json({ erro: "Erro ao buscar contato" })
    }
  }

}
