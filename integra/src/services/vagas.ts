// API Configuration
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// ============= VAGAS =============

export interface VagaDTO {
  id: number;
  titulo: string;
  descricao: string;
  especializacao: string;
  nivelExperiencia: string;
  tipoContrato: string;
  modalidade: string;
  localizacao?: string;
  salarioMin?: number;
  salarioMax?: number;
  requisitos?: string;
  beneficios?: string;
  status: string;
  dataCriacao: string;
  nomeEmpresa: string;
  totalCandidaturas: number;
}

export interface CreateVagaDTO {
  titulo: string;
  descricao: string;
  especializacao: string;
  nivelExperiencia: string;
  tipoContrato: string;
  modalidade: string;
  localizacao?: string;
  salarioMin?: number;
  salarioMax?: number;
  requisitos?: string;
  beneficios?: string;
  dataExpiracao?: string;
}

export interface CandidaturaDTO {
  vagaId: number;
  cartaApresentacao?: string;
  curriculoUrl?: string;
}

export interface CandidaturaResponseDTO {
  id: number;
  vaga: VagaDTO;
  dataCandidatura: string;
  status: string;
  cartaApresentacao?: string;
}

export interface CandidatoResumoDTO {
  alunoId: number;
  nome: string;
  especializacao?: string;
  pontuacao: number;
  linkedIn?: string;
  gitHub?: string;
}

// Listar vagas
export async function getVagas(
  especializacao?: string,
  modalidade?: string,
  nivelExperiencia?: string
): Promise<VagaDTO[]> {
  try {
    let url = `${API_URL}/Vagas?`;
    if (especializacao) url += `especializacao=${especializacao}&`;
    if (modalidade) url += `modalidade=${modalidade}&`;
    if (nivelExperiencia) url += `nivelExperiencia=${nivelExperiencia}`;

    const response = await fetch(url);
    if (!response.ok) throw new Error("Erro ao buscar vagas");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar vagas:", error);
    return [];
  }
}

// Obter vaga por ID
export async function getVaga(id: number): Promise<VagaDTO | null> {
  try {
    const response = await fetch(`${API_URL}/Vagas/${id}`);
    if (!response.ok) throw new Error("Vaga não encontrada");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar vaga:", error);
    return null;
  }
}

// Verificar se aluno já se candidatou - USANDO ENDPOINT DO BACKEND
export async function verificarCandidatura(
  vagaId: number,
  alunoId: number
): Promise<boolean> {
  try {
    const response = await fetch(
      `${API_URL}/Vagas/VerificarCandidatura?vagaId=${vagaId}&alunoId=${alunoId}`
    );

    if (!response.ok) {
      return false;
    }

    return await response.json();
  } catch (error) {
    console.error("Erro ao verificar candidatura:", error);
    return false;
  }
}

// Candidatar-se a vaga com tratamento de erro
export async function candidatarVaga(
  candidatura: CandidaturaDTO,
  alunoId: number
) {
  try {
    // Verificar se já se candidatou
    const jaCandidatou = await verificarCandidatura(
      candidatura.vagaId,
      alunoId
    );

    if (jaCandidatou) {
      return {
        success: false,
        jaCandidatou: true,
        mensagem: "Você já se candidatou a esta vaga",
      };
    }

    const response = await fetch(
      `${API_URL}/Vagas/Candidatar?alunoId=${alunoId}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(candidatura),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      return {
        success: false,
        jaCandidatou: errorData.message?.includes("já se candidatou") || false,
        mensagem: errorData.message || "Erro ao se candidatar à vaga",
      };
    }

    const data = await response.json();
    return {
      success: true,
      jaCandidatou: false,
      mensagem: data.mensagem || "Candidatura enviada com sucesso!",
      candidaturaId: data.candidaturaId,
    };
  } catch (error) {
    console.error("Erro ao candidatar a vaga:", error);
    return {
      success: false,
      jaCandidatou: false,
      mensagem: "Erro ao conectar com servidor",
    };
  }
}

// Minhas candidaturas
export async function getMinhasCandidaturas(
  alunoId: number
): Promise<CandidaturaResponseDTO[]> {
  try {
    const response = await fetch(
      `${API_URL}/Vagas/MinhasCandidaturas?alunoId=${alunoId}`
    );
    if (!response.ok) throw new Error("Erro ao buscar candidaturas");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar candidaturas:", error);
    return [];
  }
}

// Criar vaga (Empresa)
export async function criarVaga(vaga: CreateVagaDTO & { empresaId: number }) {
  try {
    const { empresaId, ...vagaData } = vaga;
    const response = await fetch(`${API_URL}/Vagas?empresaId=${empresaId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(vagaData),
    });

    if (!response.ok) {
      throw new Error("Erro ao criar vaga");
    }

    return await response.json();
  } catch (error) {
    console.error("Erro ao criar vaga:", error);
    alert("Erro ao criar vaga");
    return null;
  }
}

// Atualizar vaga (Empresa)
export async function atualizarVaga(
  vagaId: number,
  vaga: CreateVagaDTO & { empresaId: number }
) {
  try {
    const { ...vagaData } = vaga;
    const response = await fetch(`${API_URL}/Vagas/${vagaId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(vagaData),
    });

    if (!response.ok) {
      throw new Error("Erro ao atualizar vaga");
    }

    // Se for 204 No Content, não tente fazer .json()
    if (response.status === 204) {
      return true;
    }
    return await response.json();
  } catch (error) {
    console.error("Erro ao atualizar vaga:", error);
    alert("Erro ao atualizar vaga");
    return null;
  }
}

// Deletar vaga (Empresa)
export async function deletarVaga(vagaId: number) {
  try {
    const response = await fetch(`${API_URL}/Vagas/${vagaId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Erro ao deletar vaga");
    }

    alert("Vaga deletada com sucesso!");
    return true;
  } catch (error) {
    console.error("Erro ao deletar vaga:", error);
    alert("Erro ao deletar vaga");
    return false;
  }
}

// Criar vaga (Empresa) - manter por compatibilidade
export async function createVaga(vaga: CreateVagaDTO, empresaId: number) {
  try {
    const response = await fetch(`${API_URL}/Vagas?empresaId=${empresaId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(vaga),
    });
    return await response.json();
  } catch (error) {
    console.error("Erro ao criar vaga:", error);
    return null;
  }
}

// Minhas vagas (Empresa)
export async function getMinhasVagas(empresaId: number): Promise<VagaDTO[]> {
  try {
    const response = await fetch(
      `${API_URL}/Vagas/MinhasVagas?empresaId=${empresaId}`
    );
    if (!response.ok) throw new Error("Erro ao buscar vagas");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar minhas vagas:", error);
    return [];
  }
}

// Ver candidatos de uma vaga (Empresa)
export async function getCandidatosVaga(
  vagaId: number
): Promise<CandidatoResumoDTO[]> {
  try {
    const response = await fetch(`${API_URL}/Vagas/${vagaId}/Candidatos`);
    if (!response.ok) throw new Error("Erro ao buscar candidatos");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar candidatos:", error);
    return [];
  }
}
