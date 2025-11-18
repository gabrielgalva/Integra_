// API Configuration
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// ============= CURSOS =============

export interface CursoDTO {
  id: number;
  titulo: string;
  descricao: string;
  especializacao: string;
  nivel: string;
  cargaHoraria: number;
  pontuacaoMaxima: number;
  imagemUrl?: string;
  totalAulas: number;
  alunosInscritos?: number;
}

export interface CreateCursoDTO {
  titulo: string;
  descricao: string;
  especializacao: string;
  nivel: string;
  cargaHoraria: number;
  pontuacaoMaxima?: number;
  imagemUrl?: string;
  universidadeId?: number;
}

export interface InscricaoCursoResponseDTO {
  id: number;
  curso: CursoDTO;
  dataInscricao: string;
  status: string;
  progressoPercentual: number;
  pontuacaoObtida: number;
}

// Listar cursos
export async function getCursos(especializacao?: string): Promise<CursoDTO[]> {
  try {
    const url = especializacao
      ? `${API_URL}/Cursos?especializacao=${especializacao}`
      : `${API_URL}/Cursos`;

    const response = await fetch(url);
    if (!response.ok) throw new Error("Erro ao buscar cursos");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar cursos:", error);
    return [];
  }
}

// Obter curso por ID
export async function getCurso(id: number): Promise<CursoDTO | null> {
  try {
    const response = await fetch(`${API_URL}/Cursos/${id}`);
    if (!response.ok) throw new Error("Curso não encontrado");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar curso:", error);
    return null;
  }
}

// Inscrever-se em curso
export async function inscreverCurso(cursoId: number, alunoId: number) {
  try {
    const response = await fetch(
      `${API_URL}/Cursos/Inscrever?alunoId=${alunoId}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cursoId }),
      }
    );
    return await response.json();
  } catch (error) {
    console.error("Erro ao inscrever em curso:", error);
    return { mensagem: "Erro ao conectar com servidor" };
  }
}

// Meus cursos
export async function getMeusCursos(
  alunoId: number
): Promise<InscricaoCursoResponseDTO[]> {
  try {
    const response = await fetch(
      `${API_URL}/Cursos/MeusCursos?alunoId=${alunoId}`
    );
    if (!response.ok) throw new Error("Erro ao buscar cursos");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar meus cursos:", error);
    return [];
  }
}

// Criar curso (Universidade)
export async function createCurso(curso: CreateCursoDTO) {
  try {
    const response = await fetch(`${API_URL}/Cursos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(curso),
    });
    return await response.json();
  } catch (error) {
    console.error("Erro ao criar curso:", error);
    return null;
  }
}
