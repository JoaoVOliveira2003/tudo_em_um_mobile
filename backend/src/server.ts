import app from "./app"

const PORT = Number(process.env.PORT) || 3000

const server = app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
})

server.on("close", () => {
  console.log("Servidor encerrado!")
})

server.on("error", (error) => {
  console.error("Erro no servidor:", error)
})
