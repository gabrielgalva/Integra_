// API base URL (SEM o /api no final)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// URL completa da API REST
const API_URL = `${API_BASE_URL}`;

// ============= DASHBOARDS =============

export interface CursoResumo {
  id: number;
  titulo: string;
  progresso?: number;
  dataInicio?: string;
}

export interface VagaRecente {
  id: number;
  titulo: string;
  empresa?: string;
  dataPublicacao?: string;
  descricao: string;
  especializacao: string;
  nivelExperiencia: string;
  tipoContrato: string;
  modalidade: string;
  dataCriacao: string;
  totalCandidaturas: number;
}

export interface CandidatoResumo {
  id: number;
  nome: string;
  especializacao?: string;
  pontuacao?: number;
}

export interface CursoPopular {
  id: number;
  titulo: string;
  totalAlunos?: number;
  area?: string;
}

export interface DashboardAlunoDTO {
  nomeAluno: string;
  pontuacaoTotal: number;
  posiçãoRanking: number;
  cursosEmAndamento: number;
  cursosConcluidos: number;
  projetosParticipando: number;
  candidaturasAtivas: number;
  ultimosCursos: CursoResumo[];
}

export interface DashboardEmpresaDTO {
  nomeEmpresa: string;
  vagasAtivas: number;
  totalCandidaturas: number;
  candidatosPendentes: number;
  vagasRecentes: VagaRecente[];
  melhoresCandidatos: CandidatoResumo[];
}

export interface DashboardUniversidadeDTO {
  nomeUniversidade: string;
  totalAlunos: number;
  totalCursos: number;
  totalProjetos: number;
  taxaEmpregabilidade: number;
  cursosPopulares: CursoPopular[];
  topAlunos: CandidatoResumo[];
}

export interface AlunoTopRankingDTO {
  id: number;
  nome: string;
  especializacao?: string;
  pontuacao: number;
  posicao: number;
}

export interface RankingDTO {
  ranking: AlunoTopRankingDTO[];
  minhaPosicao?: AlunoTopRankingDTO;
}

export interface DashboardDTO {
  totalAlunos: number;
  totalEmpresas: number;
  totalUniversidades: number;
  totalProjetos: number;
  totalVagas: number;
  totalCursos: number;
}

// Dashboard do Aluno
export async function getDashboardAluno(
  alunoId: number
): Promise<DashboardAlunoDTO | null> {
  try {
    const response = await fetch(`${API_URL}/Dashboard/Aluno/${alunoId}`);
    if (!response.ok) throw new Error("Erro ao buscar dashboard");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar dashboard do aluno:", error);
    return null;
  }
}

// Dashboard da Empresa
export async function getDashboardEmpresa(
  empresaId: number
): Promise<DashboardEmpresaDTO | null> {
  try {
    const response = await fetch(`${API_URL}/Dashboard/Empresa/${empresaId}`);
    if (!response.ok) throw new Error("Erro ao buscar dashboard");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar dashboard da empresa:", error);
    return null;
  }
}

// Dashboard da Universidade
export async function getDashboardUniversidade(
  universidadeId: number
): Promise<DashboardUniversidadeDTO | null> {
  try {
    const response = await fetch(
      `${API_URL}/Dashboard/Universidade/${universidadeId}`
    );
    if (!response.ok) throw new Error("Erro ao buscar dashboard");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar dashboard da universidade:", error);
    return null;
  }
}

// Ranking Geral
export async function getRanking(
  alunoId?: number,
  especializacao?: string
): Promise<RankingDTO | null> {
  try {
    let url = `${API_URL}/Dashboard/Ranking?`;
    if (alunoId) url += `alunoId=${alunoId}&`;
    if (especializacao) url += `especializacao=${especializacao}`;

    const response = await fetch(url);
    if (!response.ok) throw new Error("Erro ao buscar ranking");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar ranking:", error);
    return null;
  }
}

// Dashboard Geral
export async function getDashboardData(): Promise<DashboardDTO> {
  try {
    const response = await fetch(`${API_URL}/dashboard`);
    if (!response.ok) {
      throw new Error("Erro ao buscar dados do dashboard");
    }

    const data: DashboardDTO = await response.json();
    return data;
  } catch (error) {
    console.error("Erro ao carregar dashboard:", error);
    return {
      totalAlunos: 0,
      totalEmpresas: 0,
      totalUniversidades: 0,
      totalProjetos: 0,
      totalVagas: 0,
      totalCursos: 0,
    };
  }
}
