import { Router } from 'express'
import { calendarioController } from '../controllers/calendarioController'

export const routerCalendario = Router()

routerCalendario.get("/academia", async(req,res) => await calendarioController.academia(req,res))

export default routerCalendario
