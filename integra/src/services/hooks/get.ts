import useSWR from "swr";
import { fetcher } from "../utils/fetcher";

export const useGetFrontAlunos = () =>
  useSWR("/api/Auth/register-frontend", fetcher);

export const useGetBackAlunos = () =>
  useSWR("/api/Auth/register-backend", fetcher);

export const useGetDatabaseAlunos = () =>
  useSWR("/api/Auth/register-database", fetcher);
