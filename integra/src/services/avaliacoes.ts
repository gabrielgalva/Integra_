// API Configuration
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// ============= AVALIAÇÕES DE PORTFÓLIO =============

export interface AvaliacaoPortfolioDTO {
  id: number;
  candidaturaId: number;
  universidadeId: number;
  nomeUniversidade: string;
  nota: number; // 0-100
  comentario?: string;
  aprovado: boolean;
  dataAvaliacao: string;
  nomeAluno: string;
  tituloVaga: string;
}

export interface CreateAvaliacaoPortfolioDTO {
  candidaturaId: number;
  nota: number; // 0-100
  comentario?: string;
  aprovado: boolean;
}

export interface CandidaturaPendenteDTO {
  candidaturaId: number;
  alunoId: number;
  nomeAluno: string;
  especializacaoAluno?: string;
  vagaId: number;
  tituloVaga: string;
  nomeEmpresa: string;
  dataCandidatura: string;
  status: string;
  cartaApresentacao?: string;
  curriculoUrl?: string;
}

// Tipos para inscritos em projetos e cursos
export interface InscritoProjetoDTO {
  inscricaoId: number;
  alunoId: number;
  nomeAluno: string;
  especializacaoAluno?: string;
  projetoId: number;
  nomeProjeto: string;
  dataInscricao: string;
}

export interface InscritoCursoDTO {
  inscricaoId: number;
  alunoId: number;
  nomeAluno: string;
  especializacaoAluno?: string;
  cursoId: number;
  nomeCurso: string;
  dataInscricao: string;
}

// Criar avaliação de portfólio
export async function criarAvaliacaoPortfolio(
  avaliacao: CreateAvaliacaoPortfolioDTO
): Promise<AvaliacaoPortfolioDTO | null> {
  try {
    const response = await fetch(`${API_URL}/Avaliacoes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(avaliacao),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Erro ao criar avaliação");
    }
    return await response.json();
  } catch (error) {
    console.error("Erro ao criar avaliação:", error);
    throw error;
  }
}

// Obter avaliação por candidatura
export async function getAvaliacaoPorCandidatura(
  candidaturaId: number
): Promise<AvaliacaoPortfolioDTO | null> {
  try {
    const response = await fetch(
      `${API_URL}/Avaliacoes/Candidatura/${candidaturaId}`
    );
    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error("Erro ao buscar avaliação");
    }
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar avaliação:", error);
    return null;
  }
}

// Obter candidaturas pendentes de avaliação (para universidade)
export async function getCandidaturasPendentesAvaliacao(
  universidadeId: number
): Promise<CandidaturaPendenteDTO[]> {
  try {
    const response = await fetch(
      `${API_URL}/Avaliacoes/Universidade/${universidadeId}/PendentesAvaliacao`
    );
    if (!response.ok) throw new Error("Erro ao buscar candidaturas pendentes");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar candidaturas pendentes:", error);
    return [];
  }
}

// Buscar alunos inscritos em projetos
export async function getInscritosProjetos(
  universidadeId: number
): Promise<InscritoProjetoDTO[]> {
  try {
    const response = await fetch(
      `${API_URL}/Avaliacoes/Universidade/${universidadeId}/InscritosProjetos`
    );
    if (!response.ok) throw new Error("Erro ao buscar inscritos em projetos");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar inscritos em projetos:", error);
    return [];
  }
}

// Buscar alunos inscritos em cursos
export async function getInscritosCursos(
  universidadeId: number
): Promise<InscritoCursoDTO[]> {
  try {
    const response = await fetch(
      `${API_URL}/Avaliacoes/Universidade/${universidadeId}/InscritosCursos`
    );
    if (!response.ok) throw new Error("Erro ao buscar inscritos em cursos");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar inscritos em cursos:", error);
    return [];
  }
}
