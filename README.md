# StockUp API — Backend

API REST para gerenciamento de produtos e estoque, construída com Node.js, Express e MongoDB/Mongoose.

## Requisitos
- Node.js 18 ou superior
- MongoDB Atlas (ou instância local)

## Como executar
1. Clone o repositório e entre na pasta do backend.
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Copie `.env.example` para `.env` e preencha `MONGODB_URI` com a URI do seu banco.
4. Inicie em modo desenvolvimento:
   ```bash
   npm run dev
   ```
   Ou modo normal: `npm start`.
5. A API ficará disponível em `http://localhost:3000`. Verifique `/api/health`.

## Rotas CRUD
| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/products` | Lista produtos; opcional `?search=termo` |
| GET | `/api/products/:id` | Busca produto pelo ID |
| POST | `/api/products` | Cadastra produto |
| PUT | `/api/products/:id` | Atualiza produto |
| DELETE | `/api/products/:id` | Exclui produto |

### Exemplo de produto JSON
```json
{
  "name": "Cimento 50kg",
  "description": "Cimento Portland",
  "category": "Construção",
  "quantity": 25,
  "minimumStock": 5,
  "price": 32.9
}
```

## Observações
- O Mongoose valida campos, quantidades e preços.
- O middleware central trata erros e rotas inexistentes.
- Nunca envie o arquivo `.env` para o GitHub.
