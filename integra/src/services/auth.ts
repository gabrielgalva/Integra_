// API Configuration
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export interface LoginRequest {
  email: string;
  senha: string;
  tipoUsuario: "aluno" | "empresa" | "universidade";
}

export interface LoginResponse {
  sucesso: boolean;
  mensagem: string;
  token?: string;
  usuario?: {
    id: number;
    nome: string;
    email: string;
    tipoUsuario: string;
  };
}

export interface RegisterAlunoRequest {
  nome: string;
  email: string;
  password: string;
  matricula?: string;
  especializacao?: "Frontend" | "Backend" | "Database";
  linkedIn?: string;
  gitHub?: string;
}

export interface RegisterEmpresaRequest {
  nome: string;
  email: string;
  password: string;
  cnpj?: string;
  descricao?: string;
  website?: string;
}

export interface RegisterUniversidadeRequest {
  nome: string;
  email: string;
  password: string;
  nomeInstituicao?: string;
  endereco?: string;
  telefone?: string;
}

export interface RegisterResponse {
  sucesso: boolean;
  mensagem: string;
  usuarioId?: number;
}

// Login
export async function login(data: LoginRequest): Promise<LoginResponse> {
  try {
    const response = await fetch(`${API_URL}/Auth/Login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Erro ao fazer login:", error);
    return {
      sucesso: false,
      mensagem: "Erro ao conectar com o servidor",
    };
  }
}

// Register Aluno
export async function registerAluno(
  data: RegisterAlunoRequest
): Promise<RegisterResponse> {
  try {
    const response = await fetch(`${API_URL}/Auth/Register/Aluno`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Erro ao registrar aluno:", error);
    return {
      sucesso: false,
      mensagem: "Erro ao conectar com o servidor",
    };
  }
}

// Register Empresa
export async function registerEmpresa(
  data: RegisterEmpresaRequest
): Promise<RegisterResponse> {
  try {
    const response = await fetch(`${API_URL}/Auth/Register/Empresa`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Erro ao registrar empresa:", error);
    return {
      sucesso: false,
      mensagem: "Erro ao conectar com o servidor",
    };
  }
}

// Register Universidade
export async function registerUniversidade(
  data: RegisterUniversidadeRequest
): Promise<RegisterResponse> {
  try {
    const response = await fetch(`${API_URL}/Auth/Register/Universidade`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Erro ao registrar universidade:", error);
    return {
      sucesso: false,
      mensagem: "Erro ao conectar com o servidor",
    };
  }
}

// Logout
export function logout() {
  localStorage.removeItem("authToken");
  localStorage.removeItem("userType");
  localStorage.removeItem("userId");
  localStorage.removeItem("userName");
}

// Check if user is authenticated
export function isAuthenticated(): boolean {
  return !!localStorage.getItem("authToken");
}

// Get user type
export function getUserType(): string | null {
  return localStorage.getItem("userType");
}
