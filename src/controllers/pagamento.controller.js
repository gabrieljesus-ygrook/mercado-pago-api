import { gerarLinkPagamento } from "../services/mercadoPago.service.js";

export async function criarPagamento(req, res) {
  try {
    const { valor, descricao } = req.body;

    if (!valor || !descricao) {
      return res.status(400).json({
        erro: "Os campos 'valor' e 'descricao' são obrigatórios."
      });
    }

    const linkPagamento = await gerarLinkPagamento(valor, descricao);

    return res.json({
      pagamento_url: linkPagamento
    });

  } catch (error) {
    console.error("Erro ao criar pagamento:", error);
    return res.status(500).json({ erro: "Erro ao criar pagamento" });
  }
}
