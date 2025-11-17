import { useState } from "react";
import { fetcher } from "../utils/fetcher";

interface LoginUnificadoResponse {
  token: string;
  userType: "aluno" | "empresa" | "universidade";
  redirectTo?: string;
}

export const useLoginUnificado = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  const login = async (
    email: string,
    senha: string,
    tipoUsuario: "aluno" | "empresa" | "universidade"
  ) => {
    setIsLoading(true);
    setError(null);

    const loginData = {
      email,
      senha,
      tipoUsuario,
    };

    try {
      // Simula diferentes endpoints baseados no tipo de usuário
      const endpoint =
        tipoUsuario === "aluno"
          ? "/api/Auth/login-aluno"
          : tipoUsuario === "empresa"
          ? "/api/Auth/login-empresa"
          : "/api/Auth/login-universidade";

      const response = await fetcher<LoginUnificadoResponse>(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      setToken(response.token);
      localStorage.setItem("authToken", response.token);
      localStorage.setItem("userType", response.userType);

      // Define redirecionamento baseado no tipo
      const defaultRedirects = {
        aluno: "/Tecnologia/Curso",
        empresa: "/Company",
        universidade: "/University",
      };

      return response.redirectTo || defaultRedirects[tipoUsuario];
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error && err.message
          ? err.message
          : "Erro ao fazer login";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return { login, isLoading, token, error };
};
