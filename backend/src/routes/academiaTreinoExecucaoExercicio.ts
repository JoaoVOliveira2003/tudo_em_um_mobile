import { Router } from 'express'
import { academiaTreinoExecucaoExercicioController } from '../controllers/academiaTreinoExecucaoExercicioController'

export const routerAcademiaTreinoExecucaoExercicio = Router()

routerAcademiaTreinoExecucaoExercicio.post("/atualizarExercicio", async(req,res) => await academiaTreinoExecucaoExercicioController.atualizarRealizado(req,res))

export default routerAcademiaTreinoExecucaoExercicio
