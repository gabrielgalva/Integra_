import useSWRMutation from "swr/mutation";
import { fetcher } from "../utils/fetcher";

type RegistroUnificadoData = {
  tipoUsuario: "aluno" | "empresa" | "universidade";
  nome: string;
  email: string;
  password: string;
  // Campos opcionais baseados no tipo
  especializacao?: "Frontend" | "Backend" | "Database";
  matricula?: string;
  linkedin?: string;
  github?: string;
  cnpj?: string;
  nomeInstituicao?: string;
};

const createRegistroUnificado = async (
  url: string,
  { arg }: { arg: RegistroUnificadoData }
) => {
  console.log("Dados enviados para registro unificado:", arg);

  // Simula diferentes endpoints baseados no tipo de usuário
  const endpoint =
    arg.tipoUsuario === "aluno"
      ? "/api/Auth/register-aluno"
      : arg.tipoUsuario === "empresa"
      ? "/api/Auth/register-empresa"
      : "/api/Auth/register-universidade";

  return fetcher(endpoint, {
    method: "POST",
    body: JSON.stringify(arg),
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const useCreateRegistroUnificado = () =>
  useSWRMutation("/api/Auth/register-unificado", createRegistroUnificado);
