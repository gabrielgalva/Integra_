"use client";

import React from "react";
import ContentLayout from "../content/content";
import { Button } from "../ui/button";
import { SparkleIcon } from "lucide-react";
import { useRouter } from "next/navigation";

const Content = () => {
  const router = useRouter();

  const handleNavigate = () => {
    router.push("/Login");
  };
  return (
    <div className="flex justify-center items-center h-screen">
      <ContentLayout>
        <div className="p-4 w-[720px] h-[500px]">
          <h1 className="text-2xl font-bold mb-6 text-[#00008b]">
            Conectando talentos ao futuro profissional
          </h1>

          <p className="mb-4">
            A Uninassau com seu projeto Integre tem o compromisso de preparar
            jovens para o mercado de trabalho e conectar empresas a
            profissionais diversificados. Nosso projeto tem um propósito claro:
            facilitar o ingresso dos alunos no mundo profissional e ajudar
            empresas a encontrar os talentos certos para suas equipes.
          </p>

          <div className="flex items-start gap-2 mb-2">
            <SparkleIcon className="mt-1 text-primary" size={20} />
            <p>
              <strong>Para os alunos</strong> – oferecemos cursos, projetos e
              capacitações que desenvolvem habilidades essenciais para o
              mercado. Além disso, você pode se candidatar a vagas exclusivas de
              empresas parceiras, ampliando suas oportunidades de carreira.
            </p>
          </div>
          <div className="flex items-start gap-2 mb-4">
            <SparkleIcon className="mt-1 text-primary" size={20} />
            <p>
              <strong>Para as empresas</strong> – disponibilizamos um espaço
              para vagas divulgadas e encontrar profissionais capacitados,
              preparados com uma formação de excelência e alinhadas às demandas
              do mercado.
            </p>
          </div>

          <p>
            Seja você um aluno em busca de sua primeira oportunidade ou uma
            empresa à procura de talentos, a Universidade Integra está aqui para
            fazer essa ponte.
          </p>

          <div className="flex justify-center mt-6">
            <Button
              onClick={handleNavigate}
              className="bg-[#00008b] text-white hover:bg-blue-800"
            >
              Venha participar desse projeto você também!
            </Button>
          </div>
        </div>
      </ContentLayout>
    </div>
  );
};

export default Content;
