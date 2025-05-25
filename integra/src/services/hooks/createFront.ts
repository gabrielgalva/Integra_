import useSWRMutation from "swr/mutation";
import { fetcher } from "../utils/fetcher";

type FrontData = {
  nomeCompleto: string;
  linkedin: string;
  github: string;
  matricula: string;
  email: string;
  password: string;
};

const createFront = async (url: string, { arg }: { arg: FrontData }) => {
  console.log("Dados enviados para criar aluno:"); // Log para depuração

  return fetcher(url, {
    method: "POST",
    body: JSON.stringify(arg),
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const useCreateFront = () =>
  useSWRMutation("/api/Auth/register-frontend", createFront);
