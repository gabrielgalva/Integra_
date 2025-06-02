"use client";

import { Button } from "@/components/ui/button";
import { Undo2 } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import React from "react";

const rankingData = [
  { rank: "001", student: "Paloma", area: "Frontend", score: 95 },
  { rank: "002", student: "Laura", area: "Frontend", score: 90 },
  { rank: "003", student: "Pedro", area: "Frontend", score: 88 },
  { rank: "004", student: "Clébler", area: "Frontend", score: 82 },
  { rank: "005", student: "Mirelly", area: "Frontend", score: 78 },
  { rank: "006", student: "Felipe", area: "Frontend", score: 75 },
  { rank: "007", student: "Clarisse", area: "Frontend", score: 72 },
];

export default function RankingTable({
  onBackClick,
}: {
  onBackClick: () => void;
}) {
  return (
    <div className="flex flex-col w-full min-h-screen bg-gradient-to-r from-[#f8fafc] via-white to-[#f8fafc] p-6">
      <Button
        onClick={onBackClick}
        className="mb-6 bg-[#00008b] w-12 h-12 text-white rounded-full shadow hover:bg-blue-900 border-none"
      >
        <Undo2 />
      </Button>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-[#00008b] mb-4">
            Ranking de Destaque
          </h1>
          <div className="space-y-4">
            {rankingData.slice(0, 3).map((item, index) => (
              <div
                key={item.rank}
                className="flex items-center justify-between p-4 rounded-xl border bg-gray-50"
              >
                <div className="flex items-center gap-4">
                  <div className="text-2xl">
                    {index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}
                  </div>
                  <div>
                    <p className="font-semibold text-lg text-gray-800">
                      {item.student}
                    </p>
                    <p className="text-sm text-gray-600">{item.area}</p>
                  </div>
                </div>
                <span className="font-bold text-blue-800 text-lg">
                  {item.score} pts
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-semibold text-[#00008b] mb-2">
              Desempenho Geral
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={rankingData}>
                <XAxis dataKey="student" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#00008b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex-1 bg-white rounded-2xl shadow-xl p-8 overflow-x-auto">
          <h2 className="text-2xl font-bold text-[#00008b] mb-6 text-center">
            Todos os Participantes
          </h2>
          <table className="min-w-full text-sm border-separate border-spacing-y-2">
            <thead>
              <tr className="text-[#00008b] text-left">
                <th className="px-4 py-2">Posição</th>
                <th className="px-4 py-2">Aluno</th>
                <th className="px-4 py-2">Área</th>
                <th className="px-4 py-2">Pontuação</th>
              </tr>
            </thead>
            <tbody>
              {rankingData.map((item, index) => (
                <tr
                  key={index}
                  className="bg-blue-50 hover:bg-blue-100 text-gray-800 rounded-md"
                >
                  <td className="px-4 py-2 font-semibold">#{item.rank}</td>
                  <td className="px-4 py-2">{item.student}</td>
                  <td className="px-4 py-2">{item.area}</td>
                  <td className="px-4 py-2 font-medium">{item.score} pts</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
