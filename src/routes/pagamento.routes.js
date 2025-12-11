import { Router } from "express";
import { criarPagamento } from "../controllers/pagamento.controller.js";

const router = Router();

router.post("/criar", criarPagamento);

export default router;
