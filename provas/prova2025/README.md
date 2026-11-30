# Sistema de Comentários - Prova A1

Aplicação frontend em React + TypeScript integrada com API .NET 8 e autenticação JWT.

## Como executar

1. Acesse a pasta `frontend-comentarios`:
   ```powershell
   cd frontend-comentarios
   ```
2. Instale as dependências:
   ```powershell
   npm install
   ```
3. Configure a URL da API no arquivo `.env` (`REACT_APP_API_URL=http://localhost:5000/api`).
4. Inicie o servidor de desenvolvimento:
   ```powershell
   npm start
   ```

## Funcionalidades
- Login com armazenamento de Token JWT no `localStorage`.
- Interceptador Axios para envio automático do header `Authorization: Bearer <token>`.
- Listagem de itens com categoria.
- Visualização de detalhes do item e seus comentários (autor e data).
- Criação e exclusão de comentários vinculados ao usuário autenticado.
