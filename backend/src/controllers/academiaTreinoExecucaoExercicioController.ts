import { Request, Response} from "express"
import { atualizarStatusRealizado } from "../services/academiaTreinoExecucaoExercicio/atualizarStatusRealizado"

export namespace academiaTreinoExecucaoExercicioController {
  export async function atualizarRealizado(req: Request, res: Response) {
    try {
      const dados = await atualizarStatusRealizado(Number(req.body.id));
      return res.json(dados);
    } catch (error) {
      console.error("Erro ao buscar contato:", error);
      return res.status(500).json({ erro: "Erro ao buscar contato" });
    }
  }
}
