import express from "express";

import authRoutes from "./routes/auth.routes";
import ocorrenciaRoutes from "./routes/ocorrencia.routes";
import comunicadoRoutes from "./routes/comunicado.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import moradorRoutes from "./routes/morador.routes";

import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(express.json());

// ROTAS
app.use("/auth", authRoutes);
app.use("/ocorrencias", ocorrenciaRoutes);
app.use("/comunicados", comunicadoRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/moradores", moradorRoutes);

// TRATAMENTO GLOBAL DE ERROS
app.use(errorMiddleware);

app.listen(3000, () => {
  console.log("Servidor executando na porta 3000");
});