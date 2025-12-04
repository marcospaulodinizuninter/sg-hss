import { config } from "./config";
import { createApp } from "./app";

const PORT = config.PORT;

const app = createApp();

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Documentação do Swagger: http://localhost:${PORT}/api/docs`);
});
