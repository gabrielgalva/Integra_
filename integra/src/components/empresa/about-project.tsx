import React from "react";
import ContentLayout from "../content/content";
import Image from "next/image";
import Logo from "@/assets/Integração.png";
import { Button } from "../ui/button";
import Benefits from "./benefits";

interface SobreProjetoProps {
  setActiveTab: (tab: string) => void;
}

const SobreProjeto: React.FC<SobreProjetoProps> = ({ setActiveTab }) => {
  return (
    <div>
      <div className="flex gap-16 p-8 items-start">
        <Image
          src={Logo}
          alt="Logo Integra"
          width={400}
          height={400}
          className="object-contain mt-6"
        />
        <ContentLayout>
          <div className="flex w-full">
            <div className="w-1/3 pr-6 p-4 flex flex-col h-[220px] justify-start">
              <h1 className="text-2xl font-bold mb-6">
                Encontre os talentos que farão a diferença na sua empresa
              </h1>
              <Button onClick={() => setActiveTab("inscrição")}>
                Cadastre sua empresa já!
              </Button>
            </div>

            <div className="w-2/3">
              <p className="text-md mt-8">
                Talentos capacitados, preparados para os desafios do mercado.
                Nosso projeto facilita a contratação de profissionais
                diversificados, tornando o processo mais eficiente e alinhado às
                suas necessidades.
              </p>
            </div>
          </div>
        </ContentLayout>
      </div>
      <Benefits />
    </div>
  );
};

export default SobreProjeto;
