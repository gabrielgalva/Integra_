"use client";
import ContentLayout from "@/components/content/content";
import { Button } from "@/components/ui/button";
import { Dispatch, SetStateAction } from "react";

interface SobreProps {
  setActiveTab: Dispatch<SetStateAction<string>>;
}

export default function Sobre({ setActiveTab }: SobreProps) {
  return (
    <div>
      <div className="flex justify-center items-center h-screen">
        <ContentLayout>
          <div className="p-4 w-[740px] h-[400px]">
            <h1 className="text-2xl font-bold mb-6 text-[#00008b]">
              NextGen Work
            </h1>

            <p className="mb-4 font-bold">
              O NextGen Work é um ambiente inovador criado para preparar
              estudantes para o mercado de trabalho de forma prática e dinâmica.
              Aqui, você terá a oportunidade de atuar como se estivesse em uma
              empresa real, participando de projetos, desenvolvendo soluções e
              adquirindo experiência essencial para sua carreira. Nosso objetivo
              é conectar aprendizado e prática, permitindo que os participantes
              aprimorem suas habilidades técnicas e comportamentais enquanto
              trabalham em equipe, lidam com os desafios do mundo corporativo e
              constroem um portfólio sólido. Seja você um estudante em busca de
              experiência ou uma empresa interessada em talentos preparados para
              o mercado, o NextGen Work é o lugar certo para transformar
              conhecimento em oportunidades.
            </p>

            <div className="flex justify-center mt-6">
              <Button
                onClick={() => setActiveTab("inscrição")}
                className="bg-[#00008b] text-white hover:bg-blue-800 w-100"
              >
                Inscreva-se
              </Button>
            </div>
          </div>
        </ContentLayout>
      </div>
    </div>
  );
}
