import useSWRMutation from "swr/mutation";
import { fetcher } from "../utils/fetcher";

type CompanyData = {
  companyName: string;
  cnpj: string;
  address: string;
  responsibleName: string;
  responsibleRole: string;
  email: string;
  password: string;
};

const cleanCNPJ = (cnpj: string) => cnpj.replace(/[^\d]/g, ""); // Remove caracteres especiais do CNPJ

const cleanCompanyData = (data: CompanyData): CompanyData => ({
  ...data,
  cnpj: cleanCNPJ(data.cnpj), // Limpa o CNPJ
  companyName: data.companyName.trim(), // Remove espaços extras do nome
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
  useSWRMutation("/api/CompanyAuth/register", createCompany);
