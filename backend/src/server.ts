import express from "express";
import authRoutes from "./routes/auth.routes";
import ocorrenciaRoutes from "./routes/ocorrencia.routes";
import comunicadoRoutes from "./routes/comunicado.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import moradorRoutes from "./routes/morador.routes";

const app = express();

app.use(express.json());
app.use("/ocorrencias", ocorrenciaRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/comunicados", comunicadoRoutes);
app.use("/moradores", moradorRoutes);


app.use("/auth", authRoutes);

app.listen(3000, () => {
  console.log("Servidor executando na porta 3000");
});