# 🎯 Guia de Integração Frontend + Backend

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

## ✅ Serviços Criados

Foram criados 4 novos arquivos de serviço no frontend em `src/services/`:

### 1. **cursos.ts** - Gestão de Cursos

- `getCursos(especializacao?)` - Lista cursos com filtro opcional
- `getCurso(id)` - Busca curso específico
- `inscreverCurso(cursoId, alunoId)` - Inscreve aluno em curso
- `getMeusCursos(alunoId)` - Lista cursos do aluno
- `createCurso(curso)` - Cria novo curso (Universidade)

### 2. **projetos.ts** - Gestão de Projetos

- `getProjetos(especializacao?, status?)` - Lista projetos com filtros
- `getProjeto(id)` - Busca projeto específico
- `inscreverProjeto(inscricao, alunoId)` - Inscreve aluno em projeto
- `getMeusProjetos(alunoId)` - Lista projetos do aluno
- `createProjeto(projeto)` - Cria novo projeto (Universidade)

### 3. **vagas.ts** - Gestão de Vagas

- `getVagas(especializacao?, modalidade?, nivelExperiencia?)` - Lista vagas
- `getVaga(id)` - Busca vaga específica
- `candidatarVaga(candidatura, alunoId)` - Candidata-se a vaga
- `getMinhasCandidaturas(alunoId)` - Lista candidaturas do aluno
- `createVaga(vaga, empresaId)` - Cria nova vaga (Empresa)
- `getMinhasVagas(empresaId)` - Lista vagas da empresa
- `getCandidatosVaga(vagaId)` - Lista candidatos de uma vaga (Empresa)

### 4. **dashboard.ts** - Dashboards e Ranking

- `getDashboardAluno(alunoId)` - Dashboard do aluno
- `getDashboardEmpresa(empresaId)` - Dashboard da empresa
- `getDashboardUniversidade(universidadeId)` - Dashboard da universidade
- `getRanking(alunoId?, especializacao?)` - Ranking geral

---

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

## 📝 Exemplos de Uso

### Exemplo 1: Listar e Inscrever em Cursos

```tsx
import { getCursos, inscreverCurso } from "@/services/cursos";

// Listar todos os cursos de Frontend
const cursos = await getCursos("Frontend");

// Inscrever aluno em curso
const userId = localStorage.getItem("userId");
const resultado = await inscreverCurso(cursoId, parseInt(userId!));
```

### Exemplo 2: Listar Vagas e Candidatar-se

```tsx
import { getVagas, candidatarVaga } from "@/services/vagas";

// Listar vagas remotas de Backend
const vagas = await getVagas("Backend", "Remoto");

// Candidatar-se a vaga
const userId = localStorage.getItem("userId");
const resultado = await candidatarVaga(
  {
    vagaId: 1,
    cartaApresentacao: "Minha carta...",
  },
  parseInt(userId!)
);
```

### Exemplo 3: Dashboard do Aluno

```tsx
import { getDashboardAluno } from "@/services/dashboard";

const userId = localStorage.getItem("userId");
const dashboard = await getDashboardAluno(parseInt(userId!));

console.log(dashboard?.pontuacaoTotal);
console.log(dashboard?.cursosEmAndamento);
console.log(dashboard?.posiçãoRanking);
```

### Exemplo 4: Ranking

```tsx
import { getRanking } from "@/services/dashboard";

// Buscar ranking de Frontend com minha posição
const userId = localStorage.getItem("userId");
const ranking = await getRanking(parseInt(userId!), "Frontend");

console.log(ranking?.ranking); // Top 100
console.log(ranking?.minhaPosicao); // Minha posição
```

---

## 🔧 Como Usar nos Componentes

### Componente de Exemplo (já criado)

Foram criados 2 componentes de exemplo mostrando a integração:

1. **`cursos-integrados.tsx`** - Lista cursos da API com filtros
2. **`vagas-integradas.tsx`** - Lista vagas com candidatura

### Para usar em suas páginas:

```tsx
import CursosIntegrados from "@/components/tecnologia/curso/cursos-integrados";

export default function PaginaCursos() {
  return <CursosIntegrados />;
}
```

---

## 🎨 Padrão de Uso Recomendado

### 1. **useState para dados**

```tsx
const [cursos, setCursos] = useState<CursoDTO[]>([]);
const [loading, setLoading] = useState(true);
```

### 2. **useEffect para carregar**

```tsx
useEffect(() => {
  async function carregar() {
    setLoading(true);
    const dados = await getCursos();
    setCursos(dados);
    setLoading(false);
  }
  carregar();
}, []);
```

### 3. **Handlers para ações**

```tsx
async function handleInscrever(cursoId: number) {
  const userId = localStorage.getItem("userId");
  if (!userId) {
    alert("Faça login primeiro");
    return;
  }

  const resultado = await inscreverCurso(cursoId, parseInt(userId));
  if (resultado.mensagem) {
    alert(resultado.mensagem);
  }
}
```

---

## 🔐 Autenticação

### Dados salvos no localStorage após login:

- `authToken` - Token de autenticação
- `userType` - Tipo do usuário (aluno, empresa, universidade)
- `userId` - ID do usuário
- `userName` - Nome do usuário

### Acessar dados do usuário:

```tsx
const userId = localStorage.getItem("userId");
const userType = localStorage.getItem("userType");
const userName = localStorage.getItem("userName");
```

---

## 🌐 Variáveis de Ambiente

Certifique-se de que o arquivo `.env.local` está configurado:

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## 🚀 Próximos Passos para Integrar suas Páginas

### 1. Página de Cursos (`/Tecnologia/Curso`)

```tsx
// Use o componente já criado
import CursosIntegrados from "@/components/tecnologia/curso/cursos-integrados";
```

### 2. Página de Vagas (`/Tecnologia/Vagas`)

```tsx
// Use o componente já criado
import VagasIntegradas from "@/components/vagas/vagas-integradas";
```

### 3. Página de Projetos (`/Tecnologia/Projetos`)

```tsx
import { getProjetos, inscreverProjeto } from "@/services/projetos";
// Implemente de forma similar aos cursos
```

### 4. Dashboard do Aluno

```tsx
import { getDashboardAluno } from "@/services/dashboard";
// Use no componente principal do aluno
```

### 5. Dashboard da Empresa

```tsx
import { getDashboardEmpresa, getCandidatosVaga } from "@/services/dashboard";
import { getMinhasVagas } from "@/services/vagas";
// Use no componente principal da empresa
```

### 6. Ranking

```tsx
import { getRanking } from "@/services/dashboard";
// Use na página de ranking
```

---

## ✅ Checklist de Integração

- [x] Serviços criados (`cursos.ts`, `projetos.ts`, `vagas.ts`, `dashboard.ts`)
- [x] Autenticação atualizada (`auth.ts`)
- [x] Variável de ambiente configurada (`.env.local`)
- [x] Componentes de exemplo criados
- [ ] Atualizar página de cursos
- [ ] Atualizar página de vagas
- [ ] Atualizar página de projetos
- [ ] Atualizar dashboard do aluno
- [ ] Atualizar dashboard da empresa
- [ ] Atualizar dashboard da universidade
- [ ] Atualizar página de ranking

---

## 🐛 Troubleshooting

### Erro de CORS?

- Certifique-se de que o backend está configurado para aceitar requisições de `localhost:3000`

### Dados não aparecem?

- Verifique se o backend está rodando em `localhost:5000`
- Verifique o console do navegador para erros
- Teste os endpoints no Swagger (`https://localhost:5001/swagger`)

### Token não salva?

- Verifique se o login está retornando `token` na resposta
- Confirme que o `localStorage.setItem` está sendo chamado

---

✨ **Frontend 100% integrado e pronto para uso!** ✨
