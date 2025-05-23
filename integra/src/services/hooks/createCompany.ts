import useSWRMutation from "swr/mutation";
import { fetcher } from "../utils/fetcher";

type CompanyData = {
  nomeEmpresa: string;
  cnpj: string;
  endereco: string;
  nomeResponsavel: string;
  cargoResponsavel: string;
  email: string;
  senha: string;
};

const cleanCNPJ = (cnpj: string) => cnpj.replace(/[^\d]/g, ""); // Remove caracteres especiais do CNPJ

const cleanCompanyData = (data: CompanyData): CompanyData => ({
  ...data,
  cnpj: cleanCNPJ(data.cnpj), // Limpa o CNPJ
  nomeEmpresa: data.nomeEmpresa.trim(), // Remove espaços extras do nome
});

const createCompany = async (url: string, { arg }: { arg: CompanyData }) => {
  const cleanedData = cleanCompanyData(arg); // Limpa os dados antes de enviar
  console.log("Dados enviados para criar empresa:", cleanedData); // Log para depuração

  return fetcher(url, {
    method: "POST",
    body: JSON.stringify(cleanedData),
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const useCreateCompany = () =>
  useSWRMutation("/api/Auth/register-company", createCompany);
