"use client";

import { useRouter } from "next/navigation";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye } from "lucide-react";

const vagas = [
  {
    id: "001",
    status: "Aberta",
    area: "Frontend",
    descricao: "Desenvolvimento de APIs REST com Node.js.",
  },
  {
    id: "002",
    status: "Pendente",
    area: "Frontend",
    descricao: "Criação de interfaces com React e Tailwind.",
  },
  {
    id: "003",
    status: "Fechada",
    area: "Frontend",
    descricao: "Administração e modelagem de banco de dados PostgreSQL.",
  },
  {
    id: "004",
    status: "Fechada",
    area: "Frontend",
    descricao: "Administração e modelagem de banco de dados PostgreSQL.",
  },
  {
    id: "005",
    status: "Fechada",
    area: "Frontend",
    descricao: "Administração e modelagem de banco de dados PostgreSQL.",
  },
  {
    id: "006",
    status: "Fechada",
    area: "Frontend",
    descricao: "Administração e modelagem de banco de dados PostgreSQL.",
  },
  {
    id: "007",
    status: "Fechada",
    area: "Frontend",
    descricao: "Administração e modelagem de banco de dados PostgreSQL.",
  },
];

export default function VagasFront() {
  const router = useRouter();
  return (
    <div>
      <Table className="shadow rounded-md border w-150">
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Área</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vagas.map((vaga) => (
            <TableRow key={vaga.id}>
              <TableCell>{vaga.id}</TableCell>
              <TableCell className="text-black">{vaga.status}</TableCell>
              <TableCell className="text-black flex items-center gap-2">
                {vaga.area}
                <Eye
                  className="cursor-pointer text-black"
                  onClick={() => router.push(`/Frontend/Vagas/Candidatura`)}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
