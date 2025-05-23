import { useState } from "react";
import { fetcher } from "../utils/fetcher";

interface LoginResponse {
  token: string;
}

export const InscrevaFront = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  const login = async (email: string, senha: string) => {
    setIsLoading(true);
    setError(null);

    const loginData = {
      email,
      senha,
    };

    try {
      const response = await fetcher<LoginResponse>("/api/Auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      setToken(response.token);
      localStorage.setItem("authToken", response.token);

      // Sempre retorna para /NextGen após login
      return "/Frontend/NextGen";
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
