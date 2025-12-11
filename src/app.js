import dotenv from "dotenv";
dotenv.config();

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import pagamentoRoutes from "./routes/pagamento.routes.js";

// Necessário para resolver __dirname em ESModules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Servir arquivos HTML, CSS, JS da pasta /public
app.use(express.static(path.join(__dirname, "../public")));

app.use(express.json());
app.use("/pagamento", pagamentoRoutes);

export default app;
