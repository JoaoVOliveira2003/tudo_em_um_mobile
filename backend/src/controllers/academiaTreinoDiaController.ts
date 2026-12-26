import { Request, Response} from "express"
import { getTodosDadosTelaIncial } from "../services/academiaTreinoDia/academiaTreinoDiaTelaInicial"

export namespace academiaTreinoDiaController {
  export async function getDadosTelaIncial(req: Request, res: Response) {
    try {
      const dados = await getTodosDadosTelaIncial();
      return res.json(dados);
    } catch (error) {
      console.error("Erro ao buscar contato:", error);
      return res.status(500).json({ erro: "Erro ao buscar contato" });
    }
  }
}
