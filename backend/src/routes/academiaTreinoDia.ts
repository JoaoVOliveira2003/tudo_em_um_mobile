import {Router} from "express"
import { academiaTreinoDiaController } from "../controllers/academiaTreinoDiaController"


export const routerAcademiaTreinoDias = Router()

routerAcademiaTreinoDias.get("/getDadosCompletosTelaInicial", async(req,res) => await academiaTreinoDiaController.getDadosTelaIncial(req,res))

export default routerAcademiaTreinoDias
