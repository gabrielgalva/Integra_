"use client";

import React from "react";
import { Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import SubHeader from "../header/sub-header";

const alunos = [
  { ranking: "001", aluno: "Aluno001", area: "Backend" },
  { ranking: "002", aluno: "Aluno002", area: "Frontend" },
  { ranking: "003", aluno: "Aluno003", area: "Backend" },
  { ranking: "004", aluno: "Aluno004", area: "Frontend" },
  { ranking: "005", aluno: "Aluno005", area: "Backend" },
  { ranking: "006", aluno: "Aluno006", area: "Backend" },
  { ranking: "007", aluno: "Aluno007", area: "Database" },
];

const CompanyPage = () => {
  const router = useRouter();

  return (
    <div>
      <SubHeader
        activeTab={""}
        setActiveTab={function (): void {
          throw new Error("Function not implemented.");
        }}
        tabs={[]}
      />

      <h2 className="text-3xl ml-16 mt-14 font-bold">
        Desempenho dos melhores alunos
      </h2>
      <div className="p-6">
        <div className="items-center justify-center flex flex-col">
          <div className="mt-8 mx-auto">
            <div className="flex justify-between items-start gap-140 mb-4"></div>
          </div>

          <div className="flex p-4 items-center justify-center">
            <Table className="shadow rounded-md border w-150">
              <TableHeader>
                <TableRow>
                  <TableHead>Ranking</TableHead>
                  <TableHead>Aluno</TableHead>
                  <TableHead>Área</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {alunos.map((aluno) => (
                  <TableRow key={aluno.ranking}>
                    <TableCell>{aluno.ranking}</TableCell>
                    <TableCell>{aluno.aluno}</TableCell>
                    <TableCell className="flex items-center gap-2">
                      {aluno.area}
                      <Eye
                        className="cursor-pointer text-black"
                        onClick={() => router.push(`/Company/${aluno.ranking}`)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyPage;
