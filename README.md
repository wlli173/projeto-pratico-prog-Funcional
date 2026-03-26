# Análise de Vendas - produtos.json

## Estrutura dos Dados

O arquivo `produtos.json` armazena dados sobre vendas com o seguinte formato:

```json
{
    "id": 1,
    "produto": "Notebook",
    "valor": 3200,
    "categoria": "tech",
    "data": "2024-03-15",
    "vendedor": "Ana"
}
```

### Campos

| Campo | Descrição |
|-------|-----------|
| `id` | Identificador único da venda |
| `produto` | Nome do produto vendido |
| `valor` | Preço do produto |
| `categoria` | Categoria do produto |
| `data` | Data da venda |
| `vendedor` | Funcionário responsável pela venda |

## Possíveis Análises

- Análise das vendas por dia ou período
- Análise das vendas por categoria
- Análise das vendas por vendedor
- Valor médio das vendas
- Cálculo de comissão para vendedor

## Abordagem Imperativa vs Funcional

### Exemplo Imperativo

```java
function vendaPorCategoria(string categoria) {
    Vendas vendaCategoria[] = [];
    
    for(int i = 0; i < 50; i++) {
        if(vendas[i].categoria == categoria) {
            vendaCategoria[i] = vendas[i];
        }
    }
    
    return vendaCategoria;
}
```

**Características:** Iteração explícita sobre o vetor, lógica imperativa com controle de fluxo.

### Comparação

* Testabilidade
Uma implementação funcional seria mais testável por natureza, por utilizar funções mais pequenas, puras e previsiveis.
* Reaproveitamento
Com programação funcional o codigo será mais reaproveitavél através da composição de funcões
* Clareza
Na programação funcional a implementação será mais declarativa por exemplo: "vendas.filter(...)..." A inteção da função será clara para o leitor;

## Conclusão

O arquivo contém funções para a filtragem dos dados de vendas, utilizando do paradigma da programação funcional, foram implmentados filtros de categoria, vendas por vendedor, total de vendas e etc. Também contém 2 exemplos de pipelines utilizando 3 estágios com as funções basicas, que simulam consultas básicas sobre as vendas. Estes pipelines poderiam ser utilizados por exemplo no cálculo da comissão dos funcionarios e assim por diante. Para a implmentação foi necessário a pesquisa e estudo das formas de implementação dos pipelines em JavaScript, por exemplo, como implmentar um pipeline com passando mais de um parâmetro e como indicar quais estagios utilizam estes parâmetros.