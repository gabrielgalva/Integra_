# Integra Backend API

API backend para o sistema Integra - plataforma de gestão educacional unificada.

## 🚀 Tecnologias

- ASP.NET Core 8.0
- Entity Framework Core
- SQL Server
- Swagger/OpenAPI

## 📋 Funcionalidades

### Autenticação

- Login unificado para 3 tipos de usuários:
  - **Alunos**: Estudantes de tecnologia
  - **Empresas**: Empresas parceiras buscando talentos
  - **Universidades**: Instituições de ensino

### Endpoints

#### Login

```http
POST /api/Auth/Login
Content-Type: application/json

{
  "email": "usuario@exemplo.com",
  "senha": "senha123",
  "tipoUsuario": "aluno" // ou "empresa" ou "universidade"
}
```

#### Registro de Aluno

```http
POST /api/Auth/Register/Aluno
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@exemplo.com",
  "password": "senha123",
  "matricula": "2024001",
  "especializacao": "Frontend", // "Frontend", "Backend" ou "Database"
  "linkedIn": "linkedin.com/in/joao",
  "gitHub": "github.com/joao"
}
```

#### Registro de Empresa

```http
POST /api/Auth/Register/Empresa
Content-Type: application/json

{
  "nome": "Tech Company",
  "email": "contato@techcompany.com",
  "password": "senha123",
  "cnpj": "12.345.678/0001-90",
  "descricao": "Empresa de tecnologia",
  "website": "https://techcompany.com"
}
```

#### Registro de Universidade

```http
POST /api/Auth/Register/Universidade
Content-Type: application/json

{
  "nome": "Universidade Federal",
  "email": "contato@universidade.edu.br",
  "password": "senha123",
  "nomeInstituicao": "Universidade Federal de Tecnologia",
  "endereco": "Rua Exemplo, 123",
  "telefone": "(11) 1234-5678"
}
```

## ⚙️ Configuração

### 1. Instalar dependências

Certifique-se de ter o .NET 8.0 SDK instalado. Então, instale os pacotes necessários:

```bash
cd integra-backend/IntegraAPI
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package Microsoft.EntityFrameworkCore.Tools
dotnet add package Microsoft.EntityFrameworkCore.Design
```

### 2. Configurar banco de dados

O arquivo `appsettings.json` já está configurado com a connection string:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "server=WINAPLNJSXBZBO0;database=integre;trusted_connection=true;trustservercertificate=true;"
  }
}
```

### 3. Criar migrations e atualizar banco de dados

```bash
# Criar migration inicial
dotnet ef migrations add InitialCreate

# Atualizar banco de dados
dotnet ef database update
```

### 4. Executar a API

```bash
dotnet run
```

A API estará disponível em:

- HTTP: `http://localhost:5000`
- HTTPS: `https://localhost:5001`
- Swagger UI: `https://localhost:5001/swagger`

## 🗄️ Estrutura do Banco de Dados

O sistema usa **Table Per Hierarchy (TPH)** para armazenar todos os tipos de usuários em uma única tabela com um discriminador.

### Tabela Usuarios

| Campo           | Tipo      | Descrição                                         |
| --------------- | --------- | ------------------------------------------------- |
| Id              | int       | Chave primária                                    |
| Nome            | string    | Nome do usuário/empresa/instituição               |
| Email           | string    | Email único                                       |
| SenhaHash       | string    | Hash SHA256 da senha                              |
| TipoUsuario     | string    | Discriminador: "aluno", "empresa", "universidade" |
| DataCriacao     | DateTime  | Data de criação                                   |
| DataAtualizacao | DateTime? | Data da última atualização                        |
| Ativo           | bool      | Status do usuário                                 |
| Matricula       | string?   | Apenas para alunos                                |
| Especializacao  | string?   | Apenas para alunos                                |
| LinkedIn        | string?   | Apenas para alunos                                |
| GitHub          | string?   | Apenas para alunos                                |
| Pontuacao       | int?      | Apenas para alunos                                |
| CNPJ            | string?   | Apenas para empresas                              |
| Descricao       | string?   | Apenas para empresas                              |
| Website         | string?   | Apenas para empresas                              |
| NomeInstituicao | string?   | Apenas para universidades                         |
| Endereco        | string?   | Apenas para universidades                         |
| Telefone        | string?   | Apenas para universidades                         |

## 🔒 Segurança

- Senhas são armazenadas usando hash SHA256
- Email único por usuário
- Validação de dados nos DTOs
- CORS configurado para permitir apenas o frontend local

⚠️ **Nota**: Para produção, implemente JWT para autenticação e use bcrypt ou Argon2 para hash de senhas.

## 📝 Próximos Passos

1. Implementar JWT para autenticação
2. Adicionar endpoints para atualização de perfil
3. Implementar recuperação de senha
4. Adicionar logging
5. Implementar testes unitários

## 🔗 Integração com Frontend

O frontend Next.js deve fazer requisições para:

- Login: `POST http://localhost:5000/api/Auth/Login`
- Registro: `POST http://localhost:5000/api/Auth/Register/{TipoUsuario}`

Exemplo de integração no frontend:

```typescript
// services/auth.ts
const API_URL = "http://localhost:5000/api/Auth";

export async function login(email: string, senha: string, tipoUsuario: string) {
  const response = await fetch(`${API_URL}/Login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha, tipoUsuario }),
  });
  return response.json();
}

export async function registerAluno(data: RegisterAlunoDTO) {
  const response = await fetch(`${API_URL}/Register/Aluno`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
}
```
