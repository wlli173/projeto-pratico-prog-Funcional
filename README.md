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

