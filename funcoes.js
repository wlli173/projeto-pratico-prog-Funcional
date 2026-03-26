const fs = require("fs/promises");
const path = require("path");

const carregarVendas = async (caminho) => {
  const dados = await fs.readFile(caminho, "utf-8");
  return JSON.parse(dados);
};

// Factory para filtro por categoria
const criarFiltrarPorCategoria = (dataset) => {
    return (categoria) => {
        return (vendas) => {
            const dados = vendas || dataset;
            
            if (!dados || dados.length === 0) {
                return [];
            }
            
            if (!categoria || typeof categoria !== 'string') {
                return dados;
            }
            
            return dados.filter(item => item.categoria === categoria);
        };
    };
};

// Factory para filtro por valor mínimo 
const criarFiltroPorValorMinimo = (dataset) => {
    return (valorMinimo) => {
        return (vendas) => {
            const dados = vendas || dataset;
            
            if (!dados || dados.length === 0) {
                return [];
            }
            
            if (typeof valorMinimo !== 'number') {
                return dados;
            }
            
            return dados.filter((venda) => venda.valor >= valorMinimo);
        };
    };
};

// Factory retorno do total de vendas
const criarTotalGeralVendas = () => {
  return (vendas) => {
    if (!vendas || vendas.length === 0) {
      return 0;
    }
    return vendas.reduce((total, item) => {
      if (typeof item.valor !== "number") {
        return total;
      }
      return total + item.valor;
    }, 0);
  };
};

// Factory para total por categoria
const criarTotalCategorias = (dataset) => {
    return (vendas) => {
        const dados = vendas || dataset;
        
        const resumo = dados.reduce((acc, venda) => {
            if (!acc[venda.categoria]) {
                acc[venda.categoria] = 0;
            }
            acc[venda.categoria] += venda.valor;
            return acc;
        }, {});
        return resumo;
    };
};

// Factory consulta por vendedor
const criarConsultaPorFuncionario = (dataset) => {
  return (nomeFuncionario) => {
    if (!nomeFuncionario || typeof nomeFuncionario !== "string") {
      return [];
    }
    return dataset.filter((item) => item.vendedor === nomeFuncionario);
  };
};

// Factory filtro por período
const criarFiltrarPorPeriodo = (dataset) => {
  return (dataInicio, dataFim) => {
    return (vendas) => {
      const dados = vendas || dataset;

      if (!dados || dados.length === 0) {
        return [];
      }

      const inicio = new Date(dataInicio);
      const fim = new Date(dataFim);

      if (isNaN(inicio) || isNaN(fim)) {
        console.error("Datas inválidas");
        return [];
      }

      return dados.filter((item) => {
        const dataVenda = new Date(item.data);
        return dataVenda >= inicio && dataVenda <= fim;
      });
    };
  };
};

// Factory para ordenação por valor
const criarOrdemPorValor = (dataset) => {
    return (ordem) => {
        return (vendas) => {
            const dados = vendas || dataset;
            
            if (!dados || dados.length === 0) {
                return [];
            }
            
            return [...dados].sort((a, b) =>
                ordem === "asc" ? a.valor - b.valor : b.valor - a.valor
            );
        };
    };
};

// Pipe
const pipe = (...fns) => (valorInicial) => 
    fns.reduce((valor, fn) => fn(valor), valorInicial);

async function main() {
  const vendas = await carregarVendas(path.join(__dirname, "produtos.json"));
  
  console.log(`Total de vendas carregadas: ${vendas.length}`);

  // Instanciando as funções 
  const totalVendas = criarTotalGeralVendas();
  const filtrarPorCategoria = criarFiltrarPorCategoria(vendas);
  const filtrarPorValorMinimo = criarFiltroPorValorMinimo(vendas);
  const ordenarPorValor = criarOrdemPorValor(vendas);
  const consultarVendasPorFuncionario = criarConsultaPorFuncionario(vendas);
  const filtrarPorPeriodo = criarFiltrarPorPeriodo(vendas);
  const totalCategorias = criarTotalCategorias(vendas);

  // Testes das funções básicas
  const valorTotalVendas = totalVendas(vendas);
  console.log(`Total geral de vendas: ${valorTotalVendas}`);
  
  const resumoCategorias = totalCategorias(vendas);
  console.log("Resumo por categoria:", resumoCategorias);
  
  // Criando filtros específicos
  const tech = filtrarPorCategoria("tech");
  const vendasTech = tech(vendas);
  console.log(`Total de vendas tech: ${vendasTech.length}`);
  
  const valorMinimo = filtrarPorValorMinimo(3000);
  const vendasAcima3000 = valorMinimo(vendas);
  console.log(`Vendas acima de 3000: ${vendasAcima3000.length}`);
  
  const vendasFuncionario = consultarVendasPorFuncionario("Carlos");
  console.log(`Vendas do Carlos: ${vendasFuncionario.length}`);

  // Pipelines

  // 1. Total de vendas de um funcionário por categoria
  const totalVendasPorFuncionario = (nome, categoria) => pipe(
      consultarVendasPorFuncionario,  // Recebe nome, retorna vendas do funcionário
      filtrarPorCategoria(categoria),  // Recebe vendas, filtra por categoria
      totalVendas                      // Recebe vendas filtradas, retorna total
  )(nome);

  // Teste do pipeline
  const totalTechJoao = totalVendasPorFuncionario('Eduardo', 'tech');
  console.log(`Total vendas tech do Eduardo: ${totalTechJoao}`);
  
  const totalTechAna = totalVendasPorFuncionario("Ana", "tech");
  console.log(`Total vendas tech da Ana: ${totalTechAna}`);

  // 2. Total de vendas de um funcionário por período
  const totalVendasFuncionarioNoPeriodo = (nome, inicio, fim) => pipe(
      consultarVendasPorFuncionario, 
      filtrarPorPeriodo(inicio, fim), 
      totalVendas
   )(nome);

  console.log(totalVendasFuncionarioNoPeriodo('Ana', '2024-01-01', '2024-04-30'));

  // Testes para validar as funções
  console.assert(
    filtrarPorCategoria("tech")(vendas).every((venda) => venda.categoria === "tech"),
    "O filtro por categoria não está funcionando corretamente."
  );

  console.assert(
    filtrarPorValorMinimo(3000)(vendas).every((venda) => venda.valor >= 3000),
    "O filtro por valor mínimo não está funcionando corretamente."
  );

  const vendasOrdenadasAsc = ordenarPorValor("asc")(vendas);
  console.assert(
    vendasOrdenadasAsc.every(
      (venda, i) =>
        i === 0 || venda.valor >= vendasOrdenadasAsc[i - 1].valor
    ),
    "A ordenação por valor (ascendente) não está funcionando corretamente."
  );

  const vendasOrdenadasDesc = ordenarPorValor("desc")(vendas);
  console.assert(
    vendasOrdenadasDesc.every(
      (venda, i) =>
        i === 0 || venda.valor <= vendasOrdenadasDesc[i - 1].valor
    ),
    "A ordenação por valor (descendente) não está funcionando corretamente."
  );

}

main()