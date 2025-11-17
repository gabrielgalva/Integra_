# 🚀 INÍCIO RÁPIDO - Integra Platform

## Para começar a usar:

### Opção 1: Script Automático (Windows)

```bash
# Na pasta raiz do projeto, execute:
start.bat
```

### Opção 2: Manual

**Terminal 1 - Backend:**

```bash
cd integra-backend/IntegraAPI
dotnet restore
dotnet ef database update
dotnet run
```

**Terminal 2 - Frontend:**

```bash
cd integra
npm install  # apenas na primeira vez
npm run dev
```

## 🌐 URLs da Aplicação

- **Frontend:** http://localhost:3000
- **Backend API:** https://localhost:5001
- **Swagger UI:** https://localhost:5001/swagger

## ✅ O que foi integrado:

### Frontend (Next.js + TypeScript)

- ✅ Componente de Login integrado com API
- ✅ Componente de Registro integrado com API
- ✅ Serviço de autenticação (`src/services/auth.ts`)
- ✅ Variáveis de ambiente configuradas
- ✅ Tratamento de erros e feedback ao usuário
- ✅ Armazenamento de token e dados do usuário

### Backend (C# .NET)

- ✅ AuthController com endpoints de login e registro
- ✅ Models: Usuario, Aluno, Empresa, Universidade
- ✅ DTOs para requisições e respostas
- ✅ Entity Framework com SQL Server
- ✅ CORS configurado para aceitar frontend
- ✅ Hash de senhas com SHA256

## 🧪 Testando a Integração

### 1. Criar uma conta de teste:

1. Acesse: http://localhost:3000/Register
2. Selecione o tipo de usuário (Aluno, Empresa ou Universidade)
3. Preencha os dados
4. Clique em "Criar Conta"

### 2. Fazer login:

1. Acesse: http://localhost:3000/Login
2. Use o email e senha cadastrados
3. Selecione o mesmo tipo de usuário
4. Clique em "Entrar"

### 3. Testar via Swagger:

1. Acesse: https://localhost:5001/swagger
2. Expanda o endpoint `POST /api/Auth/Register/Aluno`
3. Clique em "Try it out"
4. Insira os dados de teste
5. Execute

## 📊 Fluxo de Autenticação

```
Frontend                    Backend                     Database
   |                           |                            |
   |-- POST /api/Auth/Register ->|                           |
   |                           |-- Valida dados             |
   |                           |-- Hash senha               |
   |                           |-- INSERT INTO Usuarios --> |
   |<---- { sucesso: true } ---|                            |
   |                           |                            |
   |-- POST /api/Auth/Login -->|                           |
   |                           |-- Busca usuário ---------> |
   |                           |<-- Retorna dados ----------|
   |                           |-- Valida senha             |
   |                           |-- Gera token               |
   |<---- { token, usuario } --|                            |
   |                           |                            |
   |-- Salva no localStorage   |                            |
   |-- Redireciona p/ dashboard|                           |
```

## 🔧 Configurações Importantes

### Frontend (.env.local)

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api/Auth
```

### Backend (appsettings.json)

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "server=WINAPLNJSXBZBO0;database=integre;trusted_connection=true;trustservercertificate=true;"
  }
}
```

## 🐛 Solucionando Problemas

### "Erro ao conectar com o servidor"

- Verifique se o backend está rodando
- Confirme a URL no .env.local
- Teste o endpoint diretamente no Swagger

### "Email já cadastrado"

- Use um email diferente
- Ou limpe o banco de dados: `dotnet ef database update`

### Erro de CORS

- Certifique-se de que o frontend está em localhost:3000
- Verifique a configuração de CORS no Program.cs

### Banco de dados não conecta

- Verifique se o SQL Server está rodando
- Confirme o nome do servidor em appsettings.json
- Execute: `dotnet ef database update`

## 📝 Próximos Passos

- [ ] Implementar JWT real (atualmente usa token simplificado)
- [ ] Adicionar refresh token
- [ ] Implementar recuperação de senha
- [ ] Adicionar validação de email
- [ ] Implementar logout
- [ ] Adicionar middleware de autenticação
- [ ] Criar guards de rota no frontend

## 🎯 Endpoints Disponíveis

| Método | Endpoint                          | Descrição                |
| ------ | --------------------------------- | ------------------------ |
| POST   | `/api/Auth/Login`                 | Login unificado          |
| POST   | `/api/Auth/Register/Aluno`        | Registro de estudante    |
| POST   | `/api/Auth/Register/Empresa`      | Registro de empresa      |
| POST   | `/api/Auth/Register/Universidade` | Registro de universidade |

---

✨ **A integração está completa e pronta para uso!** ✨
