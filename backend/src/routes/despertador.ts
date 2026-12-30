import { Router } from 'express'
import { despertadorController } from '../controllers/despertadorController'

export const routerDespertador = Router()

routerDespertador.post("/salvar", async(req,res) => await despertadorController.salvarDespertador(req,res))
routerDespertador.delete("/apagar", async(req,res) => await despertadorController.deletarDespertador(req,res))
routerDespertador.get("/getDados", async(req,res) => await despertadorController.getDespertador(req,res))
routerDespertador.post("/editar", async(req,res) => await despertadorController.updateDespertador(req,res))

export default routerDespertador
