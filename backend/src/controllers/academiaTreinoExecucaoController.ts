import { Request, Response} from "express"
import { salvar as salvarTreino } from "../services/academiaTreinoExecucao/salvar"
import { finalizarStatusRealizado } from "../services/academiaTreinoExecucao/finalizarTreino"

export namespace academiaTreinoExecucaoController {
  export async function salvar(req: Request, res: Response) {
    try {
      const dados = await salvarTreino(req.body.treino);
      return res.json(dados);
    } catch (error) {
      console.error("Erro ao buscar contato:", error);
      return res.status(500).json({ erro: "Erro ao buscar contato" });
    }
  }

  export async function finalizarTreino(req:Request, res: Response) {
    try{
      const dados = await finalizarStatusRealizado(req.body.id)
      return res.json(dados)
    } catch (error) {
      console.error("Erro ao buscar contato:", error);
      return res.status(500).json({ erro: "Erro ao buscar contato" });
    }
  }
}
