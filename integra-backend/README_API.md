# 📚 Integra Backend API - Documentação Completa

## 🎯 Recursos Implementados

### ✅ Para **ALUNOS**:

- Sistema de cursos (Frontend, Backend, Database)
- Inscrição em cursos e acompanhamento de progresso
- Sistema de projetos acadêmicos
- Candidatura a vagas de emprego
- Sistema de ranking e pontuação
- Dashboard pessoal com estatísticas

### ✅ Para **EMPRESAS**:

- Criação e gerenciamento de vagas
- Visualização de candidatos
- Dashboard com métricas de recrutamento
- Acesso aos melhores talentos por especialização

### ✅ Para **UNIVERSIDADES**:

- Criação e gerenciamento de cursos
- Criação de projetos acadêmicos
- Dashboard executivo com estatísticas
- Ranking de alunos
- Métricas de empregabilidade

---

## 🔗 Endpoints da API

### 🔐 **Autenticação**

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
{
  "nome": "João Silva",
  "email": "joao@exemplo.com",
  "password": "senha123",
  "matricula": "2024001",
  "especializacao": "Frontend",
  "linkedIn": "linkedin.com/in/joao",
  "gitHub": "github.com/joao"
}
```

#### Registro de Empresa

```http
POST /api/Auth/Register/Empresa
{
  "nome": "Tech Company",
  "email": "contato@tech.com",
  "password": "senha123",
  "cnpj": "12.345.678/0001-90"
}
```

#### Registro de Universidade

```http
POST /api/Auth/Register/Universidade
{
  "nome": "Universidade Federal",
  "email": "contato@uni.edu.br",
  "password": "senha123",
  "nomeInstituicao": "Universidade Federal de Tecnologia"
}
```

---

### 📚 **Cursos** (Para Alunos)

#### Listar Todos os Cursos

```http
GET /api/Cursos?especializacao=Frontend
```

#### Obter Detalhes de um Curso

```http
GET /api/Cursos/5
```

#### Inscrever-se em um Curso

```http
POST /api/Cursos/Inscrever?alunoId=1
{
  "cursoId": 5
}
```

#### Meus Cursos (Aluno)

```http
GET /api/Cursos/MeusCursos?alunoId=1
```

#### Criar Curso (Universidade)

```http
POST /api/Cursos
{
  "titulo": "Introdução ao React",
  "descricao": "Aprenda os fundamentos do React",
  "especializacao": "Frontend",
  "nivel": "Iniciante",
  "cargaHoraria": 40,
  "pontuacaoMaxima": 100,
  "imagemUrl": "https://...",
  "universidadeId": 1
}
```

---

### 🚀 **Projetos** (Para Alunos)

#### Listar Projetos

```http
GET /api/Projetos?especializacao=Backend&status=Aberto
```

#### Detalhes de um Projeto

```http
GET /api/Projetos/5
```

#### Inscrever-se em Projeto

```http
POST /api/Projetos/Inscrever?alunoId=1
{
  "projetoId": 5,
  "motivacao": "Tenho interesse em aprender...",
  "portfolioUrl": "https://github.com/meu-portfolio"
}
```

#### Meus Projetos (Aluno)

```http
GET /api/Projetos/MeusProjetos?alunoId=1
```

#### Criar Projeto (Universidade)

```http
POST /api/Projetos
{
  "titulo": "Sistema de E-commerce",
  "descricao": "Desenvolvimento de plataforma completa",
  "especializacao": "Backend",
  "dificuldade": "Intermediário",
  "vagasDisponiveis": 10,
  "dataInicio": "2025-01-15",
  "dataFim": "2025-06-15",
  "pontuacaoRecompensa": 150,
  "universidadeId": 1
}
```

---

### 💼 **Vagas** (Para Alunos e Empresas)

#### Listar Vagas Abertas

```http
GET /api/Vagas?especializacao=Frontend&modalidade=Remoto&nivelExperiencia=Junior
```

#### Detalhes de uma Vaga

```http
GET /api/Vagas/5
```

#### Candidatar-se a Vaga (Aluno)

```http
POST /api/Vagas/Candidatar?alunoId=1
{
  "vagaId": 5,
  "cartaApresentacao": "Tenho grande interesse...",
  "curriculoUrl": "https://..."
}
```

#### Minhas Candidaturas (Aluno)

```http
GET /api/Vagas/MinhasCandidaturas?alunoId=1
```

#### Criar Vaga (Empresa)

```http
POST /api/Vagas?empresaId=1
{
  "titulo": "Desenvolvedor React Junior",
  "descricao": "Buscamos desenvolvedor React...",
  "especializacao": "Frontend",
  "nivelExperiencia": "Junior",
  "tipoContrato": "CLT",
  "modalidade": "Remoto",
  "localizacao": "São Paulo - SP",
  "salarioMin": 3000.00,
  "salarioMax": 5000.00,
  "requisitos": "React, TypeScript, Git",
  "beneficios": "Vale alimentação, plano de saúde",
  "dataExpiracao": "2025-02-28"
}
```

#### Minhas Vagas (Empresa)

```http
GET /api/Vagas/MinhasVagas?empresaId=1
```

#### Ver Candidatos de uma Vaga (Empresa)

```http
GET /api/Vagas/5/Candidatos
```

---

### 📊 **Dashboards**

#### Dashboard do Aluno

```http
GET /api/Dashboard/Aluno/1
```

**Retorna:**

- Nome e pontuação total
- Posição no ranking
- Cursos em andamento e concluídos
- Projetos participando
- Candidaturas ativas
- Últimos cursos inscritos

#### Dashboard da Empresa

```http
GET /api/Dashboard/Empresa/1
```

**Retorna:**

- Vagas ativas
- Total de candidaturas
- Candidatos pendentes
- Vagas recentes
- Melhores candidatos disponíveis

#### Dashboard da Universidade

```http
GET /api/Dashboard/Universidade/1
```

**Retorna:**

- Total de alunos, cursos e projetos
- Taxa de empregabilidade
- Cursos mais populares
- Top 10 alunos do ranking

#### Ranking Geral

```http
GET /api/Dashboard/Ranking?especializacao=Frontend&alunoId=1
```

**Retorna:**

- Top 100 alunos no ranking
- Posição do aluno logado (se informado)

---

## 🗄️ Estrutura do Banco de Dados

### Tabelas Principais:

1. **Usuario** (TPH - Table Per Hierarchy)

   - Aluno, Empresa, Universidade

2. **Curso**

   - Cursos de tecnologia (Frontend, Backend, Database)

3. **Aula**

   - Aulas de cada curso

4. **InscricaoCurso**

   - Relacionamento Aluno-Curso com progresso

5. **ProgressoAula**

   - Progresso do aluno em cada aula

6. **Projeto**

   - Projetos acadêmicos da universidade

7. **InscricaoProjeto**

   - Inscrições de alunos em projetos

8. **Vaga**

   - Vagas de emprego criadas por empresas

9. **Candidatura**
   - Candidaturas de alunos em vagas

---

## 🚀 Como Executar

### 1. Restaurar dependências

```bash
cd integra-backend/IntegraAPI
dotnet restore
```

### 2. Criar migrations (se necessário)

```bash
dotnet ef migrations add NomeDaMigration
```

### 3. Aplicar migrations ao banco

```bash
dotnet ef database update
```

### 4. Executar a API

```bash
dotnet run
```

### 5. Acessar Swagger

```
https://localhost:5001/swagger
```

---

## 📈 Fluxos de Uso

### 🎓 Fluxo do Aluno:

1. Registra-se no sistema
2. Faz login
3. Visualiza cursos disponíveis filtrados por especialização
4. Inscreve-se em cursos
5. Acompanha progresso e ganha pontos
6. Inscreve-se em projetos acadêmicos
7. Visualiza vagas de emprego
8. Candidata-se a vagas
9. Acompanha ranking e dashboard pessoal

### 🏢 Fluxo da Empresa:

1. Registra-se no sistema
2. Faz login
3. Cria vagas de emprego
4. Visualiza candidatos por vaga
5. Filtra candidatos por especialização e pontuação
6. Acessa dashboard com métricas
7. Gerencia status das vagas

### 🎓 Fluxo da Universidade:

1. Registra-se no sistema
2. Faz login
3. Cria cursos de tecnologia
4. Cria projetos acadêmicos
5. Acompanha estatísticas de alunos
6. Visualiza ranking de alunos
7. Monitora taxa de empregabilidade
8. Acessa dashboard executivo

---

## 🎯 Especializações Suportadas

- **Frontend**: React, Angular, Vue.js, etc.
- **Backend**: Node.js, C#, Java, Python, etc.
- **Database**: SQL Server, MongoDB, PostgreSQL, etc.

---

## 🔧 Próximas Melhorias

- [ ] Implementar JWT real
- [ ] Sistema de notificações
- [ ] Upload de arquivos (currículos, certificados)
- [ ] Sistema de chat entre empresa e candidato
- [ ] Avaliações de cursos
- [ ] Certificados digitais
- [ ] Integração com LinkedIn
- [ ] Sistema de recomendações por IA
- [ ] Relatórios exportáveis (PDF, Excel)

---

✨ **Backend completo e pronto para uso!** ✨
