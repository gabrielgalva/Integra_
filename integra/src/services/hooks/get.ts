import useSWR from "swr";
import { fetcher } from "../utils/fetcher";

export const useGetTecnologiaAlunos = () =>
  useSWR("/api/Auth/register-tecnologia", fetcher);

// Mantendo compatibilidade com APIs existentes até a migração completa
export const useGetFrontAlunos = () =>
  useSWR("/api/Auth/register-frontend", fetcher);

export const useGetBackAlunos = () =>
  useSWR("/api/Auth/register-backend", fetcher);

export const useGetDatabaseAlunos = () =>
  useSWR("/api/Auth/register-database", fetcher);
