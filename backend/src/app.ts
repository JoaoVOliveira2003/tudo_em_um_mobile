import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";

import "./schema/1associations";
import { routerAcademiaTreinoDias } from "./routes/academiaTreinoDia";

const app = express();

app.use(cookieParser());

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

app.use("/academiaTreinoDias", routerAcademiaTreinoDias);

export default app;
