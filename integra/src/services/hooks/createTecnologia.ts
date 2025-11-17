import useSWRMutation from "swr/mutation";
import { fetcher } from "../utils/fetcher";

type TecnologiaData = {
  nomeCompleto: string;
  linkedin: string;
  github: string;
  matricula: string;
  email: string;
  password: string;
  especializacao: "Frontend" | "Backend" | "Database";
};

const createTecnologia = async (
  url: string,
  { arg }: { arg: TecnologiaData }
) => {
  console.log("Dados enviados para criar aluno de Tecnologia:", arg);

  return fetcher(url, {
    method: "POST",
    body: JSON.stringify(arg),
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const useCreateTecnologia = () =>
  useSWRMutation("/api/Auth/register-tecnologia", createTecnologia);
