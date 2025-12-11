import mercadopago from "mercadopago";

export async function gerarLinkPagamento(valor, descricao) {

  // Configura aqui dentro, quando a função for chamada
  mercadopago.configure({
    access_token: process.env.MP_ACCESS_TOKEN
  });

  console.log("SERVICE EXECUTADO. TOKEN:", process.env.MP_ACCESS_TOKEN);

  const preference = {
    items: [
      {
        title: descricao,
        quantity: 1,
        currency_id: "BRL",
        unit_price: Number(valor)
      }
    ],
    back_urls: {
      success: "https://seusite.com/sucesso",
      failure: "https://seusite.com/erro",
      pending: "https://seusite.com/pendente"
    },
    auto_return: "approved"
  };

  const resposta = await mercadopago.preferences.create(preference);

  return resposta.body.init_point;
}
