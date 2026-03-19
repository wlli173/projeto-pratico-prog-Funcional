const fs = require("fs/promises");
const path = require("path");

const carregarVendas = async (caminho) => {
   const dados = await fs.readFile(caminho, "utf-8");
   return JSON.parse(dados);
}

// Função para criar um filtro por categoria
const criarFiltroPorCategoria = (vendas) => (categoria) =>
   vendas.filter(venda => venda.categoria === categoria);

// Função para criar um filtro por valor mínimo
const criarFiltroPorValorMinimo = (vendas) => (valorMinimo) =>
   vendas.filter(venda => venda.valor >= valorMinimo);

// Função para criar um resumo total por categoria
const criarTotalCategorias = (vendas) => {
   const resumo = vendas.reduce((acc, venda) => {
      if (!acc[venda.categoria]) {
         acc[venda.categoria] = 0;
      }
      acc[venda.categoria] += venda.valor;
      return acc;
   }, {});
   return resumo;
};

// Função para criar uma ordenação por valor
const criarordemPorValor = (vendas) => (ordem) => vendas.sort((a, b) => ordem === "asc" ? a.valor - b.valor : b.valor - a.valor);


async function main() {

   const vendas = await carregarVendas(path.join(__dirname, "produtos.json"));

   const filtrarPorCategoria = criarFiltroPorCategoria(vendas);
   const filtrarPorValorMinimo = criarFiltroPorValorMinimo(vendas);
   const ordenarPorValor = criarordemPorValor(vendas);
   

   const totalCategorias = criarTotalCategorias(vendas);
   const tech = filtrarPorCategoria("tech");
   const valorMinimo100 = filtrarPorValorMinimo(3000);


   // Testes para validar as funções
   console.assert(
      filtrarPorCategoria("tech").every(venda => venda.categoria === "tech"),
      "O filtro por categoria não está funcionando corretamente."
   );

   console.assert(
      filtrarPorValorMinimo(3000).every(venda => venda.valor >= 3000),
      "O filtro por valor mínimo não está funcionando corretamente."
   );

   console.assert(
      ordenarPorValor("asc").every((venda, i) => i === 0 || venda.valor >= ordenarPorValor("asc")[i - 1].valor),
      "A ordenação por valor (ascendente) não está funcionando corretamente."
   );

   console.assert(
      ordenarPorValor("desc").every((venda, i) => i === 0 || venda.valor <= ordenarPorValor("desc")[i - 1].valor),
      "A ordenação por valor (descendente) não está funcionando corretamente."
   );

   // console.log("Vendas na categoria Tech:", tech);
   // console.log("Vendas com valor mínimo de 3000:", valorMinimo100);
   // console.log("Resumo de vendas por categoria:", totalCategorias);
   // console.log("Vendas ordenadas por valor (ascendente):", ordenarPorValor("asc"));
   // console.log("Vendas ordenadas por valor (descendente):", ordenarPorValor("desc"));

}

main();