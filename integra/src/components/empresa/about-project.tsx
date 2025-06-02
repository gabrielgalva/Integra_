import React from "react";

import Image from "next/image";
import Logo from "@/assets/Integração.png";
import { Button } from "../ui/button";
import Benefits from "./benefits";

interface SobreProjetoProps {
  setActiveTab: (tab: string) => void;
}

const SobreProjeto: React.FC<SobreProjetoProps> = ({ setActiveTab }) => {
  return (
    <div className="flex h-screen">
      <div className="flex flex-col justify-center p-4">
        <div className="flex items-center">
          <Image
            src={Logo}
            alt="Logo Integra"
            width={300}
            height={360}
            className=""
            priority
          />

          <div className="max-w-2xl ml-8">
            <div>
              <h1 className="text-4xl font-extrabold text-[#00008b] mb-6 leading-snug">
                Encontre os talentos que farão a diferença na sua empresa
              </h1>
              <p className="text-lg text-gray-700 mb-8 max-w-md">
                Talentos capacitados, preparados para os desafios do mercado.
                Nosso projeto facilita a contratação de profissionais
                diversificados, tornando o processo mais eficiente e alinhado às
                suas necessidades.
              </p>
              <Button
                onClick={() => setActiveTab("inscrição")}
                className="bg-[#00008b] text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 transition"
              >
                Cadastre sua empresa já!
              </Button>
            </div>
          </div>
        </div>
      </div>

      <aside className="bg-[#00008b]  p-4 flex flex-col justify-center">
        <Benefits />
      </aside>
    </div>
  );
};

export default SobreProjeto;
