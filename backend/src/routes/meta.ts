import { Router } from 'express'
import { metaController } from '../controllers/metaController'

export const routerMeta = Router()

routerMeta.post("/salvar", async(req,res) => await metaController.salvarMeta(req,res))
routerMeta.delete("/apagar", async(req,res) => await metaController.deletarMeta(req,res))
routerMeta.get("/getDados", async(req,res) => await metaController.getMeta(req,res))
routerMeta.post("/editar", async(req,res) => await metaController.updateMeta(req,res))

export default routerMeta
