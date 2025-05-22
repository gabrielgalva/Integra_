"use client";

import React from "react";

const contratados = [
  {
    nome: "Juliana Camilo de Barros",
    area: "Backend",
    dataContratacao: "2025-04-10",
    status: "Efetivado",
  },
  {
    nome: "Lucas Silva",
    area: "Frontend",
    dataContratacao: "2025-03-22",
    status: "Efetivado",
  },
  {
    nome: "Ana Souza",
    area: "Database",
    dataContratacao: "2025-02-15",
    status: "Em experiência",
  },
  {
    nome: "Carlos Pereira",
    area: "Fullstack",
    dataContratacao: "2025-01-30",
    status: "Efetivado",
  },
  {
    nome: "João Santos",
    area: "Fullstack",
    dataContratacao: "2025-01-30",
    status: "Efetivado",
  },
  {
    nome: "Maria Oliveira",
    area: "Fullstack",
    dataContratacao: "2025-01-30",
    status: "Efetivado",
  },
  {
    nome: "Fernanda Lima",
    area: "Fullstack",
    dataContratacao: "2025-01-30",
    status: "Em experiência",
  },
  {
    nome: "João Pedro",
    area: "Fullstack",
    dataContratacao: "2025-01-30",
    status: "Em experiência",
  },
  {
    nome: "Marcelo Costa",
    area: "Fullstack",
    dataContratacao: "2025-01-30",
    status: "Em experiência",
  },
  {
    nome: "Fernanda Melo",
    area: "Fullstack",
    dataContratacao: "2025-01-30",
    status: "Em experiência",
  },
];

const Relatorio = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl p-4 font-bold text-[#00008b] mb-6">
        Relatório de jovens contratados após a adesão da Integra:
      </h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-[#00008b] text-white">
              <th className="py-3 px-4 text-left">Nome</th>
              <th className="py-3 px-4 text-left">Área</th>
              <th className="py-3 px-4 text-left">Data de Contratação</th>
              <th className="py-3 px-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {contratados.map((pessoa, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 0 ? "bg-gray-50" : "bg-white"}
              >
                <td className="py-2 px-4">{pessoa.nome}</td>
                <td className="py-2 px-4">{pessoa.area}</td>
                <td className="py-2 px-4">
                  {new Date(pessoa.dataContratacao).toLocaleDateString("pt-BR")}
                </td>
                <td className="py-2 px-4">
                  <span
                    className={
                      pessoa.status === "Efetivado"
                        ? "text-green-700 font-semibold"
                        : "text-yellow-700 font-semibold"
                    }
                  >
                    {pessoa.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Relatorio;
