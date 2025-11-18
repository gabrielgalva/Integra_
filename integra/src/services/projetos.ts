// API Configuration
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// ============= PROJETOS =============

export interface ProjetoDTO {
  id: number;
  titulo: string;
  descricao: string;
  especializacao: string;
  dificuldade: string;
  vagasDisponiveis: number;
  vagasOcupadas: number;
  dataInicio: string;
  dataFim: string;
  status: string;
  pontuacaoRecompensa: number;
}

export interface CreateProjetoDTO {
  titulo: string;
  descricao: string;
  especializacao: string;
  dificuldade: string;
  vagasDisponiveis: number;
  dataInicio: string;
  dataFim: string;
  pontuacaoRecompensa: number;
  universidadeId?: number;
}

export interface InscricaoProjetoDTO {
  projetoId: number;
  motivacao?: string;
  portfolioUrl?: string;
}

export interface InscricaoProjetoResponseDTO {
  id: number;
  projeto: ProjetoDTO;
  dataInscricao: string;
  status: string;
  motivacao?: string;
}

// Listar projetos
export async function getProjetos(
  especializacao?: string,
  status?: string
): Promise<ProjetoDTO[]> {
  try {
    let url = `${API_URL}/Projetos?`;
    if (especializacao) url += `especializacao=${especializacao}&`;
    if (status) url += `status=${status}`;

    const response = await fetch(url);
    if (!response.ok) throw new Error("Erro ao buscar projetos");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar projetos:", error);
    return [];
  }
}

// Obter projeto por ID
export async function getProjeto(id: number): Promise<ProjetoDTO | null> {
  try {
    const response = await fetch(`${API_URL}/Projetos/${id}`);
    if (!response.ok) throw new Error("Projeto não encontrado");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar projeto:", error);
    return null;
  }
}

// Inscrever-se em projeto
export async function inscreverProjeto(
  inscricao: InscricaoProjetoDTO,
  alunoId: number
) {
  try {
    const response = await fetch(
      `${API_URL}/Projetos/Inscrever?alunoId=${alunoId}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inscricao),
      }
    );
    return await response.json();
  } catch (error) {
    console.error("Erro ao inscrever em projeto:", error);
    return { mensagem: "Erro ao conectar com servidor" };
  }
}

// Meus projetos
export async function getMeusProjetos(
  alunoId: number
): Promise<InscricaoProjetoResponseDTO[]> {
  try {
    const response = await fetch(
      `${API_URL}/Projetos/MeusProjetos?alunoId=${alunoId}`
    );
    if (!response.ok) throw new Error("Erro ao buscar projetos");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar meus projetos:", error);
    return [];
  }
}

// Criar projeto (Universidade)
export async function createProjeto(projeto: CreateProjetoDTO) {
  try {
    const response = await fetch(`${API_URL}/Projetos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(projeto),
    });
    return await response.json();
  } catch (error) {
    console.error("Erro ao criar projeto:", error);
    return null;
  }
}
