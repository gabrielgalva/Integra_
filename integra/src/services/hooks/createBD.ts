import useSWRMutation from "swr/mutation";
import { fetcher } from "../utils/fetcher";

type BDData = {
  nomeCompleto: string;
  linkedin: string;
  github: string;
  matricula: string;
  email: string;
  password: string;
};

const createBD = async (url: string, { arg }: { arg: BDData }) => {
  console.log("Dados enviados para criar aluno:"); // Log para depuração

  return fetcher(url, {
    method: "POST",
    body: JSON.stringify(arg),
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const useCreateBD = () =>
  useSWRMutation("/api/Auth/register-database", createBD);
