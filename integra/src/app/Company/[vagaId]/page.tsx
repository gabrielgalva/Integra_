"use client";

import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Undo2 } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import HeaderCompany from "@/components/company/header";

const vagas = [
  {
    id: "001",
    status: "Aberta",
    area: "Backend",
    descricao: "Desenvolvimento de APIs REST com Node.js.",
    candidatos: [{ id: "c001", linkedin: "linkedin.com/in/devbackend" }],
  },
  {
    id: "002",
    status: "Pendente",
    area: "Frontend",
    descricao: "Criação de interfaces com React e Tailwind.",
    candidatos: [],
  },
  {
    id: "003",
    status: "Fechada",
    area: "Database",
    descricao: "Administração de banco de dados PostgreSQL.",
    candidatos: [],
  },
];

export default function VagaDetailsPage() {
  const { vagaId } = useParams();
  const router = useRouter();

  const vaga = vagas.find((v) => v.id === vagaId);

  if (!vaga) return <div className="p-6">Vaga não encontrada.</div>;

  return (
    <div>
      <HeaderCompany />
      <div className="p-16 mx-auto space-y-6">
        <div className="flex items-start space-x-8">
          <Button
            onClick={() => router.push("/Company")}
            className="bg-[#00008b] text-white hover:bg-blue-800 w-20 ml-10"
          >
            <Undo2 />
          </Button>
          <div className="flex-grow flex space-x-8">
            <form className="space-y-4 border h-100 shadow p-6 rounded-xl bg-white w-full">
              <h2 className="text-xl font-medium text-[#00008b]">
                Visualize sua Vaga
              </h2>
              <div>
                <label className="block font-medium">Nome</label>
                <Input value={`Desenvolvedor ${vaga.area}`} readOnly />
              </div>
              <div>
                <label className="block font-medium">Descrição</label>
                <Textarea value={vaga.descricao} readOnly />
              </div>
              <div>
                <label className="block font-medium">Área</label>
                <Input value={vaga.area} readOnly />
              </div>
            </form>

            <div className="border shadow p-6 rounded-xl bg-white w-full">
              <h2 className="text-xl font-medium mb-4 text-[#00008b]">
                Candidatos
              </h2>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>LinkedIn</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vaga.candidatos.length > 0 ? (
                    vaga.candidatos.map((candidato) => (
                      <TableRow key={candidato.id}>
                        <TableCell>{candidato.id}</TableCell>
                        <TableCell>{candidato.linkedin}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={2}>Nenhum candidato ainda.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
