"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LabelList,
} from "recharts";

const data = [
  {
    periodo: "Antes da Integre",
    tempo: 45,
  },
  {
    periodo: "Depois da Integre",
    tempo: 18,
  },
];

const Painel = () => {
  return (
    <div>
      <div className="flex">
        <main className="w-full bg-white text-black p-8 rounded-tl-xl shadow-lg">
          <div className="gap-8">
            <div className="bg-white p-6 w-full rounded-lg shadow">
              <div className="flex">
                <div>
                  <h2 className="text-xl text-[#00008b] font-bold mb-4">
                    A INTEGRE oferece uma solução moderna e eficiente para o
                    recrutamento de alunos da Uninassau, superando os métodos
                    tradicionais de contratação.
                  </h2>
                  <p className="mb-4 text-[#00008b] font-bold">
                    Benefícios para sua empresa:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      Acesso direto aos talentos: Conecte-se com jovens
                      alinhados ao perfil que sua empresa procura.
                    </li>
                    <li>
                      Recrutamento mais rápido: Filtros e ferramentas
                      inteligentes reduzem o tempo de seleção.
                    </li>
                    <li>
                      Contratações mais assertivas: Foque em candidatos com as
                      habilidades certas.
                    </li>
                    <li>
                      Redução de custos e esforço: Menos tempo e recursos gastos
                      em processos longos e ineficazes.
                    </li>
                  </ul>
                </div>
                <div className="bg-[#00008b] text-white p-2 rounded-lg w-72 mt-6 mr-10 shadow flex items-center justify-center">
                  <h2 className="text-xl font-bold text-center">
                    A INTEGRE é uma ponte entre sua empresa e os melhores
                    talentos.
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* Painel Gráfico */}
          <div className="mt-8 flex bg-white gap-20 p-6 rounded-lg shadow items-center">
            <h2 className="text-2xl w-[300px] text-[#00008b] font-bold mb-2 text-center">
              Tempo médio de contratação
              <br />
              <span className="text-base font-normal text-black">
                (em dias)
              </span>
            </h2>
            <div className="flex-1 min-w-[400px] h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data}
                  margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="periodo" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="tempo" fill="#00008b" radius={[8, 8, 0, 0]}>
                    <LabelList dataKey="tempo" position="top" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Painel;
