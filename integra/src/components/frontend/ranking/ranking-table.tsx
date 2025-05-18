"use client";

import { Button } from "@/components/ui/button";
import { Eye, Undo2 } from "lucide-react";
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
    <div className="flex flex-col md:flex-row min-h-screen bg-white">
      {/* Left Section */}
      <Button
        onClick={onBackClick}
        className="mt-8 bg-[#00008b] w-14 ml-4 h-14 text-white px-4 py-2 rounded-lg hover:bg-white hover:text-[#00008b] border-2 border-[#00008b] transition"
      >
        <Undo2 />
      </Button>
      <div className="flex-1 ml-20 p-8">
        <h1 className="text-3xl mt-10 font-bold text-[#00008b] mb-6">
          Ranking de melhores alunos
        </h1>
        <div className="bg-white border border-gray-300 rounded-lg shadow-lg p-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-4 border-b">Ranking</th>
                <th className="p-4 border-b">Aluno</th>
                <th className="p-4 border-b">Área</th>
              </tr>
            </thead>
            <tbody>
              {rankingData.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="p-4 border-b">{item.rank}</td>
                  <td className="p-4 border-b">{item.student}</td>
                  <td className="p-4 border-b flex items-center gap-2">
                    {item.area}
                    <Eye />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 bg-[#00008b] text-white p-8 flex flex-col ml-80">
        <h2 className="text-4xl font-bold mb-4">
          Seu nome não <br /> está na lista?
        </h2>
        <p className="mb-4 text-xl">
          Não se preocupe, você está numa plataforma onde o crescimento e o
          aprendizado são constantes e acessíveis!
        </p>
        <h2 className="text-4xl font-bold mb-4">
          Quer saber como colocar seu nome na lista?
        </h2>
        <p className="mb-4 text-xl">
          Participe ativamente dos cursos, dos sistemas e dos projetos da
          Integre, você também poderá fazer parte do nosso ranking e estar cada
          vez mais próximo do topo da lista.
        </p>
        <p className="mt-4 text-xl">
          <strong>Lembre-se:</strong> Aqui priorizamos aprendizado de qualidade
          de forma ativa. Nós nos importamos com velocidade e sim com qualidade!
        </p>
      </div>
    </div>
  );
};

export default RankingTable;
