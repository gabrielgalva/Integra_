"use client";

import React from "react";
import { Eye } from "lucide-react";
import { useRouter } from "next/navigation";

const alunos = [
  { ranking: "001", aluno: "Aluno001", area: "Backend" },
  { ranking: "002", aluno: "Aluno002", area: "Frontend" },
  { ranking: "003", aluno: "Aluno003", area: "Backend" },
  { ranking: "004", aluno: "Aluno004", area: "Frontend" },
  { ranking: "005", aluno: "Aluno005", area: "Backend" },
  { ranking: "006", aluno: "Aluno006", area: "Backend" },
  { ranking: "007", aluno: "Aluno007", area: "Database" },
];

const areaColors: Record<string, string> = {
  Backend: "bg-blue-100 text-blue-800",
  Frontend: "bg-green-100 text-green-800",
  Database: "bg-yellow-100 text-yellow-800",
};

const CompanyPage = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-12">
      <div className=" w-full mb-8">
        <h1 className="text-3xl font-bold text-[#00008b] mb-4">
          Ranking dos melhores alunos
        </h1>
        <p className="text-gray-700 text-lg font-bold mb-6">
          Confira abaixo o ranking atualizado dos melhores alunos da plataforma
          Integra. Este ranking é composto por estudantes que mais se destacaram
          em suas áreas, demonstrando alto desempenho, dedicação e participação
          ativa em nossos projetos e cursos. Utilize essa lista para identificar
          talentos e conhecer os perfis de destaque do nosso ecossistema!
        </p>
      </div>
      <div className="w-full  bg-white rounded shadow border border-gray-200 p-0 overflow-x-auto">
        <table className="w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-[#00008b] text-white">
              <th className="py-3 px-4 text-left">Ranking</th>
              <th className="py-3 px-4 text-left">Aluno</th>
              <th className="py-3 px-4 text-left">Área</th>
              <th className="py-3 px-4 text-left">Ações</th>
            </tr>
          </thead>
          <tbody>
            {alunos.map((aluno, idx) => (
              <tr
                key={aluno.ranking}
                className={idx % 2 === 0 ? "bg-gray-50" : "bg-white"}
              >
                <td className="py-2 px-4 font-bold text-[#00008b]">
                  {aluno.ranking}
                </td>
                <td className="py-2 px-4">{aluno.aluno}</td>
                <td className="py-2 px-4">
                  <span
                    className={`px-3 py-1 rounded-full font-medium text-sm ${
                      areaColors[aluno.area] || "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {aluno.area}
                  </span>
                </td>
                <td className="py-2 px-4">
                  <Eye
                    className="cursor-pointer text-[#00008b] hover:text-blue-600 transition"
                    onClick={() => router.push(`/Company/${aluno.ranking}`)}
                    size={20}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CompanyPage;
