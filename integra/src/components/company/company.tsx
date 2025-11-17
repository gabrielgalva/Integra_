"use client";

import React, { useState, useMemo } from "react";
import { Eye } from "lucide-react";
import { useRouter } from "next/navigation";

const alunos = [
  {
    ranking: "1",
    aluno: "Juliana",
    area: "Tecnologia",
    especializacao: "Backend",
    projetos: 5,
  },
  {
    ranking: "2",
    aluno: "Gabriel",
    area: "Tecnologia",
    especializacao: "Frontend",
    projetos: 3,
  },
  {
    ranking: "3",
    aluno: "Aline",
    area: "Tecnologia",
    especializacao: "Backend",
    projetos: 7,
  },
  {
    ranking: "4",
    aluno: "João",
    area: "Tecnologia",
    especializacao: "Frontend",
    projetos: 2,
  },
  {
    ranking: "5",
    aluno: "Carlos",
    area: "Tecnologia",
    especializacao: "Backend",
    projetos: 4,
  },
  {
    ranking: "6",
    aluno: "Marina",
    area: "Tecnologia",
    especializacao: "Backend",
    projetos: 1,
  },
  {
    ranking: "7",
    aluno: "Marcos",
    area: "Tecnologia",
    especializacao: "Database",
    projetos: 6,
  },
];

const especializacaoColors: Record<string, string> = {
  Backend: "bg-green-100 text-green-800",
  Frontend: "bg-blue-100 text-blue-800",
  Database: "bg-purple-100 text-purple-800",
  Fullstack: "bg-orange-100 text-orange-800",
};

const CompanyPage = () => {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [filterEspecializacao, setFilterEspecializacao] = useState("Todas");

  const filteredAlunos = useMemo(() => {
    return alunos.filter((aluno) => {
      const matchesEspecializacao =
        filterEspecializacao === "Todas" ||
        aluno.especializacao === filterEspecializacao;
      const matchesSearch =
        aluno.aluno.toLowerCase().includes(search.toLowerCase()) ||
        aluno.ranking.includes(search);
      return matchesEspecializacao && matchesSearch;
    });
  }, [search, filterEspecializacao]);

  const showFullList = search.trim() !== "" || filterEspecializacao !== "Todas";

  const top3 = showFullList ? [] : filteredAlunos.slice(0, 3);
  const others = showFullList ? filteredAlunos : filteredAlunos.slice(3);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-white p-12 space-y-8">
      <div className="w-full max-w-7xl">
        <h1 className="text-4xl font-extrabold text-[#00008b] mb-2">
          Ranking dos melhores alunos
        </h1>
        <p className="text-gray-700 text-lg mb-6">
          Confira abaixo o ranking atualizado dos melhores alunos da plataforma
          Integra. Todos são formados na área de Tecnologia com especializações
          em Frontend, Backend e Database.
        </p>

        <div className="flex flex-col md:flex-row md:items-center md:space-x-6 space-y-4 md:space-y-0 mb-8">
          <input
            type="text"
            placeholder="Pesquisar por nome ou ranking..."
            className="border border-gray-300 rounded px-4 py-2 flex-grow focus:outline-none focus:ring-2 focus:ring-[#00008b]"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#00008b]"
            value={filterEspecializacao}
            onChange={(e) => setFilterEspecializacao(e.target.value)}
          >
            <option value="Todas">Todas as especializações</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Database">Database</option>
            <option value="Fullstack">Fullstack</option>
          </select>

          <button
            className="bg-[#00008b] text-white px-4 py-2 rounded hover:bg-blue-900 transition"
            onClick={() => alert("Funcionalidade de exportar em breve!")}
          >
            Exportar lista
          </button>
        </div>

        {!showFullList && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {top3.map((aluno) => (
              <div
                key={aluno.ranking}
                className="p-6 rounded-lg shadow-lg border border-gray-200 bg-white flex flex-col items-center"
              >
                <div className="w-24 h-24 rounded-full bg-[#00008b] flex items-center justify-center text-white text-3xl font-bold mb-4">
                  {aluno.aluno.slice(0, 1)}
                </div>
                <h3 className="text-xl font-semibold text-[#00008b] mb-1">
                  {aluno.aluno}
                </h3>
                <div className="text-center mb-2">
                  <div className="text-sm text-gray-600 mb-1">{aluno.area}</div>
                  <span
                    className={`px-3 py-1 rounded-full font-medium text-sm ${
                      especializacaoColors[aluno.especializacao] ||
                      "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {aluno.especializacao}
                  </span>
                </div>
                <p className="text-gray-600">Projetos: {aluno.projetos}</p>
                <button
                  onClick={() => router.push(`/Company/${aluno.ranking}`)}
                  className="mt-4 text-[#00008b] hover:text-blue-700 font-semibold transition"
                >
                  Ver detalhes &rarr;
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="overflow-x-auto border border-gray-200 rounded shadow">
          <table className="w-full text-left">
            <thead className="bg-[#00008b] text-white">
              <tr>
                <th className="py-3 px-4">Ranking</th>
                <th className="py-3 px-4">Aluno</th>
                <th className="py-3 px-4">Área</th>
                <th className="py-3 px-4">Especialização</th>
                <th className="py-3 px-4">Projetos</th>
                <th className="py-3 px-4">Ações</th>
              </tr>
            </thead>
            <tbody>
              {others.length > 0 ? (
                others.map((aluno, idx) => (
                  <tr
                    key={aluno.ranking}
                    className={idx % 2 === 0 ? "bg-gray-50" : "bg-white"}
                  >
                    <td className="py-2 px-4 font-bold text-[#00008b]">
                      {aluno.ranking}
                    </td>
                    <td className="py-2 px-4">{aluno.aluno}</td>
                    <td className="py-2 px-4">{aluno.area}</td>
                    <td className="py-2 px-4">
                      <span
                        className={`px-3 py-1 rounded-full font-medium text-sm ${
                          especializacaoColors[aluno.especializacao] ||
                          "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {aluno.especializacao}
                      </span>
                    </td>
                    <td className="py-2 px-4">{aluno.projetos}</td>
                    <td className="py-2 px-4">
                      <Eye
                        className="cursor-pointer text-[#00008b] hover:text-blue-600 transition"
                        onClick={() => router.push(`/Company/${aluno.ranking}`)}
                        size={20}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-4 text-gray-500 font-semibold"
                  >
                    Nenhum aluno encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CompanyPage;
