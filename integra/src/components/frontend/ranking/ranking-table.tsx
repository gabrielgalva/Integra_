"use client";

import { Button } from "@/components/ui/button";
import { Undo2 } from "lucide-react";
import React from "react";

const RankingTable = ({ onBackClick }: { onBackClick: () => void }) => {
  const rankingData = [
    { rank: "001", student: "Aluno001", area: "Frontend" },
    { rank: "002", student: "Aluno002", area: "Frontend" },
    { rank: "003", student: "Aluno003", area: "Frontend" },
    { rank: "004", student: "Aluno004", area: "Frontend" },
    { rank: "005", student: "Aluno005", area: "Frontend" },
    { rank: "006", student: "Aluno006", area: "Frontend" },
    { rank: "007", student: "Aluno007", area: "Frontend" },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gradient-to-r from-[#f8fafc] via-white to-[#f8fafc]">
      {/* Left Section */}
      <Button
        onClick={onBackClick}
        className="mt-8 bg-[#00008b] w-12 ml-4 h-12 text-white rounded-full shadow hover:bg-blue-900 hover:text-white border-none transition"
      >
        <Undo2 />
      </Button>
      <div className="flex-1 ml-0 md:ml-20 p-4 md:p-8 flex flex-col items-center">
        <h1 className="text-3xl mt-10 font-bold text-[#00008b] mb-8 tracking-tight">
          Ranking de melhores alunos
        </h1>
        <div className="w-full max-w-2xl bg-white border border-gray-100 rounded-xl shadow p-0 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-gray-100">
                <th className="p-4 font-semibold text-base text-[#00008b]">
                  <span className="inline-flex items-center gap-2">
                    <span className="text-lg">🏆</span>Ranking
                  </span>
                </th>
                <th className="p-4 font-semibold text-base text-[#00008b]">
                  <span className="inline-flex items-center gap-2">
                    <span className="text-lg">👤</span>Aluno
                  </span>
                </th>
                <th className="p-4 font-semibold text-base text-[#00008b]">
                  <span className="inline-flex items-center gap-2">
                    <span className="text-lg">💻</span>Área
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rankingData.map((item, index) => (
                <tr
                  key={index}
                  className={`transition-all duration-200 ${
                    index === 0
                      ? "bg-yellow-50"
                      : index === 1
                      ? "bg-gray-50"
                      : index === 2
                      ? "bg-orange-50"
                      : "bg-white"
                  } hover:bg-blue-50`}
                >
                  <td className="p-4 text-center">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full font-bold text-base shadow-sm ${
                        index === 0
                          ? "bg-yellow-400 text-white"
                          : index === 1
                          ? "bg-gray-300 text-[#00008b]"
                          : index === 2
                          ? "bg-orange-300 text-white"
                          : "bg-blue-100 text-[#00008b]"
                      }`}
                    >
                      {index === 0
                        ? "🥇"
                        : index === 1
                        ? "🥈"
                        : index === 2
                        ? "🥉"
                        : ""}
                      {item.rank}
                    </span>
                  </td>
                  <td className="p-4 text-base">
                    <span
                      className={`${
                        index === 0
                          ? "font-bold text-[#bfa100]"
                          : index === 1
                          ? "font-semibold text-[#3b82f6]"
                          : index === 2
                          ? "font-semibold text-[#f59e42]"
                          : "font-medium text-gray-700"
                      }`}
                    >
                      {item.student}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="inline-block bg-blue-50 text-[#00008b] px-3 py-1 rounded-full font-medium shadow-sm">
                      {item.area}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 bg-white text-[#00008b] p-8 flex flex-col md:ml-20 mt-10 md:mt-0 rounded-tl-2xl rounded-bl-2xl shadow">
        <h2 className="text-2xl font-bold mb-3">Seu nome não está na lista?</h2>
        <p className="mb-4 text-base">
          Não se preocupe, você está numa plataforma onde o crescimento e o
          aprendizado são constantes e acessíveis!
        </p>
        <h2 className="text-xl font-semibold mb-3 mt-6">
          Quer saber como colocar seu nome na lista?
        </h2>
        <p className="mb-4 text-base">
          Participe ativamente dos cursos, dos sistemas e dos projetos da
          Integre. Você também poderá fazer parte do nosso ranking e estar cada
          vez mais próximo do topo da lista.
        </p>
        <p className="mt-4 text-base">
          <strong>Lembre-se:</strong> Aqui priorizamos aprendizado de qualidade
          de forma ativa. Nós não nos importamos com velocidade, e sim com
          qualidade!
        </p>
      </div>
    </div>
  );
};

export default RankingTable;
