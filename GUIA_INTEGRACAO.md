# Guia de Integração - Frontend com Backend

## 📁 Arquivos Criados

### Backend (C# .NET)

```
integra-backend/IntegraAPI/
├── Models/
│   ├── Usuario.cs          # Classe base abstrata
│   ├── Aluno.cs            # Modelo de aluno
│   ├── Empresa.cs          # Modelo de empresa
│   └── Universidade.cs     # Modelo de universidade
├── DTOs/
│   ├── LoginRequestDTO.cs
│   ├── LoginResponseDTO.cs
│   ├── RegisterAlunoDTO.cs
│   ├── RegisterEmpresaDTO.cs
│   ├── RegisterUniversidadeDTO.cs
│   └── RegisterResponseDTO.cs
├── Controllers/
│   └── AuthController.cs   # Endpoints de autenticação
├── Data/
│   └── ApplicationDbContext.cs  # Contexto do EF Core
├── Program.cs              # Configuração da API
├── IntegraAPI.csproj       # Dependências do projeto
└── appsettings.json        # Configurações (já existente)
```

### Frontend (Next.js/TypeScript)

```
integra/src/
├── services/
│   └── auth.ts             # Serviço de integração com API
└── .env.local.example      # Exemplo de variáveis de ambiente
```

## 🚀 Passos para Começar

### 1. Configurar o Backend

```bash
# Navegar até a pasta do backend
cd integra-backend/IntegraAPI

# Restaurar dependências
dotnet restore

# Criar a migration inicial
dotnet ef migrations add InitialCreate

# Criar/atualizar o banco de dados
dotnet ef database update

# Executar a API
dotnet run
```

A API estará disponível em: `https://localhost:5001/swagger`

### 2. Configurar o Frontend

```bash
# Criar arquivo .env.local
cp .env.local.example .env.local

# Editar .env.local e adicionar:
NEXT_PUBLIC_API_URL=http://localhost:5000/api/Auth
```

### 3. Atualizar Componentes de Login e Registro

Você precisará atualizar os componentes do frontend para usar o serviço real:

#### Atualizar `login-unificado.tsx`:

```typescript
import { login } from "@/services/auth";

const onSubmit = async (data: LoginData) => {
  setIsLoading(true);

  const result = await login({
    email: data.email,
    senha: data.senha,
    tipoUsuario: data.tipoUsuario,
  });

  if (result.sucesso && result.token && result.usuario) {
    localStorage.setItem("authToken", result.token);
    localStorage.setItem("userType", result.usuario.tipoUsuario);
    localStorage.setItem("userId", result.usuario.id.toString());
    localStorage.setItem("userName", result.usuario.nome);

    // Redireciona baseado no tipo de usuário
    switch (result.usuario.tipoUsuario) {
      case "aluno":
        router.push("/Tecnologia/Curso");
        break;
      case "empresa":
        router.push("/Company");
        break;
      case "universidade":
        router.push("/University");
        break;
    }
  } else {
    alert(result.mensagem || "Erro ao fazer login");
  }

  setIsLoading(false);
};
```

#### Atualizar `register-unificado.tsx`:

```typescript
import {
  registerAluno,
  registerEmpresa,
  registerUniversidade,
} from "@/services/auth";

const onSubmit = async (data: RegisterData) => {
  setIsLoading(true);

  let result;

  switch (data.tipoUsuario) {
    case "aluno":
      result = await registerAluno({
        nome: data.nome,
        email: data.email,
        password: data.password,
        matricula: data.matricula,
        especializacao: data.especializacao,
        linkedIn: data.linkedin,
        gitHub: data.github,
      });
      break;

    case "empresa":
      result = await registerEmpresa({
        nome: data.nome,
        email: data.email,
        password: data.password,
        cnpj: data.cnpj,
      });
      break;

    case "universidade":
      result = await registerUniversidade({
        nome: data.nome,
        email: data.email,
        password: data.password,
        nomeInstituicao: data.nomeInstituicao,
      });
      break;
  }

  if (result?.sucesso) {
    alert(result.mensagem);
    router.push(`/Login?tipo=${data.tipoUsuario}`);
  } else {
    alert(result?.mensagem || "Erro ao registrar");
  }

  setIsLoading(false);
};
```

## 🔍 Testando a Integração

### Usando Swagger UI

1. Acesse `https://localhost:5001/swagger`
2. Teste os endpoints manualmente

### Usando o Frontend

1. Execute o backend: `dotnet run` (na pasta IntegraAPI)
2. Execute o frontend: `npm run dev` (na pasta integra)
3. Acesse `http://localhost:3000/Register`
4. Crie uma conta de teste
5. Faça login em `http://localhost:3000/Login`

## 📊 Endpoints da API

| Método | Endpoint                          | Descrição                |
| ------ | --------------------------------- | ------------------------ |
| POST   | `/api/Auth/Login`                 | Login unificado          |
| POST   | `/api/Auth/Register/Aluno`        | Registro de aluno        |
| POST   | `/api/Auth/Register/Empresa`      | Registro de empresa      |
| POST   | `/api/Auth/Register/Universidade` | Registro de universidade |

## 🗄️ Banco de Dados

O sistema usa **SQL Server** com a seguinte configuração:

- Server: `WINAPLNJSXBZBO0`
- Database: `integre`
- Authentication: Windows Authentication

### Tabela Criada

Uma única tabela `Usuarios` com discriminador `TipoUsuario` contém todos os tipos de usuários (TPH - Table Per Hierarchy).

## ⚠️ Observações Importantes

1. **CORS**: O backend está configurado para aceitar requisições de `localhost:3000` e `localhost:3001`
2. **HTTPS**: O backend roda em HTTPS por padrão. Para desenvolvimento, aceite o certificado auto-assinado
3. **Segurança**: Para produção, implemente JWT tokens e use bcrypt para senhas
4. **Variáveis de Ambiente**: Certifique-se de criar o arquivo `.env.local` no frontend

## 🐛 Troubleshooting

### Erro de CORS

- Verifique se o backend está rodando
- Confirme a URL no arquivo `.env.local`

### Erro de conexão com banco

```bash
# Verifique se o SQL Server está rodando
# Confirme a connection string em appsettings.json
# Execute novamente: dotnet ef database update
```

### Frontend não conecta

- Verifique se está usando `http://localhost:5000` (HTTP) ao invés de HTTPS
- Ou configure o frontend para aceitar certificados auto-assinados
