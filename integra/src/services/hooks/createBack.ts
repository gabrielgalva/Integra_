import useSWRMutation from "swr/mutation";
import { fetcher } from "../utils/fetcher";

type BackData = {
  nomeCompleto: string;
  linkedin: string;
  github: string;
  matricula: string;
  email: string;
  password: string;
};

const createBack = async (url: string, { arg }: { arg: BackData }) => {
  console.log("Dados enviados para criar aluno:"); // Log para depuração

  return fetcher(url, {
    method: "POST",
    body: JSON.stringify(arg),
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const useCreateBack = () =>
  useSWRMutation("/api/Auth/register-backend", createBack);
