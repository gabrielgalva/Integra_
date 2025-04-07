import React from "react";
import ContentLayout from "../content/content";
import Image from "next/image";
import Logo from "@/assets/AboutProjectAluno.png";
import { Button } from "../ui/button";

interface SobreProjetoProps {
  setActiveTab: (tab: string) => void;
}

const SobreProjeto: React.FC<SobreProjetoProps> = ({ setActiveTab }) => {
  return (
    <div className="flex gap-16 p-8 items-start">
      <Image
        src={Logo}
        alt="Logo Universidade Integra"
        width={250}
        height={250}
        className="object-contain"
      />
      <ContentLayout>
        <div className="p-4 w-[660px]">
          <h1 className="text-2xl font-bold mb-6">
            O seu caminho para o mercado de trabalho começa aqui!
          </h1>
          <p className="text-md">
            Como estudante, você terá acesso à página de áreas , onde poderá
            explorar diferentes campos profissionais. Dentro de cada área,
            encontre cursos e projetos desenvolvidos para desenvolver suas
            habilidades e prepará-lovagas de empresas parceiras homologadas para
            sua área de estudo, conectando você diretamente às melhores
            oportunidades de sua carreira.
          </p>
          <div className="flex justify-center mt-6">
            <Button onClick={() => setActiveTab("areas")}>
              Venha participar desse projeto você também!
            </Button>
          </div>
        </div>
      </ContentLayout>
    </div>
  );
};

export default SobreProjeto;
