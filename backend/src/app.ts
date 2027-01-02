import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";

import "./schema/1associations";
import { routerAcademiaTreinoDias } from "./routes/academiaTreinoDia";
import { routerDespertador } from "./routes/despertador";
import { routerAcademiaTreinoExecucao } from "./routes/academiaTreinoExecucao";
import { routerAcademiaTreinoExecucaoExercicio } from "./routes/academiaTreinoExecucaoExercicio"
import { routerMeta } from "./routes/meta"
import { routerCalendario } from "./routes/calendario"

const app = express();

app.use(cookieParser());
app.use(express.json());

app.use(
  cors({
    origin: [
      'http://localhost:9000',
    ],
    credentials: true,
  }),
);


app.get("/online", (req, res) => {
  res.status(200).json({
    status: "ok",
    mensagem: "Backend online",
  });
});

app.use("/despertador", routerDespertador);
app.use("/academiaTreinoDias", routerAcademiaTreinoDias);
app.use("/academiaTreinoExecucao", routerAcademiaTreinoExecucao);
app.use("/academiaTreinoExecucaoExercicio", routerAcademiaTreinoExecucaoExercicio)
app.use("/meta", routerMeta)
app.use("/calendario", routerCalendario)

export default app;
