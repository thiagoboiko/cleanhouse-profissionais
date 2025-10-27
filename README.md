👥 Alunos
Thiago Boiko
📦 Links dos Artefatos
GitHub
Repositório: https://github.com/thiagoboiko/cleanhouse-profissionais
Docker Hub
Imagem: https://hub.docker.com/r/thiagoboiko/cleanhouse-profissionais

🐳 Como Executar com Docker

Comando para rodar:
docker run -d -p 3002:3002 -e DB_SERVER=cleanhouse-profissionais.database.windows.net -e DB_DATABASE=cleanhouse-profissionais -e DB_USER=cleanhouse_admin -e DB_PASSWORD=CleanH@use2024! -e DB_PORT=1433 -e DB_ENCRYPT=true --name profissionais-test thiagoboiko/cleanhouse-profissionais:1.0.0

- `GET /api/profissionais` - Listar todos
- `GET /api/profissionais/:id` - Buscar por ID
- `POST /api/profissionais` - Criar novo
- `PUT /api/profissionais/:id` - Atualizar
- `DELETE /api/profissionais/:id` - Deletar

### Health Check
- `GET /health` - Status do serviço

---

## 🧪 Exemplos de Uso

### Listar profissionais
```bash
curl http://localhost:3002/api/profissionais
```

### Criar profissional
```bash
curl -X POST http://localhost:3002/api/profissionais \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Carlos Silva",
    "email": "carlos@email.com",
    "telefone": "(41) 99999-5555",
    "cpf": "555.555.555-55",
    "cidade": "Curitiba",
    "estado": "PR",
    "valorHora": 40.00
  }'
```

---

## 🛠️ Tecnologias

- Node.js 18
- Express.js
- Azure SQL Server
- Docker
- MSSQL Driver

---


