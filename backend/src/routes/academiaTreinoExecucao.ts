import { Router } from "express"
import { academiaTreinoExecucaoController } from "../controllers/academiaTreinoExecucaoController"

export const routerAcademiaTreinoExecucao = Router()

routerAcademiaTreinoExecucao.post("/salvar", async(req,res) => await academiaTreinoExecucaoController.salvar(req,res))
routerAcademiaTreinoExecucao.post("/finalizarTreino", async(req,res) => await academiaTreinoExecucaoController.finalizarTreino(req,res))

export default routerAcademiaTreinoExecucao
