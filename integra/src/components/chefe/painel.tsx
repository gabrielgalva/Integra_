"use client";

import React from "react";
import Image from "next/image";
import PainelImage from "@/assets/painel.png";

const Painel = () => {
  return (
    <div>
      <div className="flex ">
        {/* Main Content */}
        <main className="w-full bg-white text-black p-8 rounded-tl-xl shadow-lg">
          <div className=" gap-8">
            {/* Left Section */}
            <div className="bg-white p-6 w-full  rounded-lg shadow">
              <div className="flex ">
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

            {/* Right Section */}
          </div>

          {/* Image Section */}
          <div className="mt-8 flex bg-white gap-20 p-6 rounded-lg shadow">
            <h2 className="text-2xl w-[300px] text-[#00008b] font-bold mb-2 text-center">
              Gráfico de tempo que sua empresa economizou após adesão à Integre
            </h2>
            <div className="flex justify-center">
              <Image
                src={PainelImage}
                alt="Gráfico de tempo economizado"
                width={900}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Painel;
