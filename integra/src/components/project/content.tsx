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
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 px-4">
      <ContentLayout>
        <div className="bg-white/90 backdrop-blur-lg rounded-xl shadow-2xl p-8 max-w-3xl w-full">
          <h1 className="text-4xl font-extrabold text-[#00008b] mb-6 text-center">
            Conectando talentos ao futuro profissional
          </h1>

          <p className="text-lg text-gray-800 mb-6 text-justify leading-relaxed">
            A <strong>Uninassau</strong>, por meio do projeto{" "}
            <span className="font-semibold text-blue-800">Integre</span>, tem o
            compromisso de preparar jovens para o mercado de trabalho e conectar
            empresas a profissionais promissores.
          </p>

          <div className="space-y-4 mb-6">
            <div className="flex items-start gap-3">
              <SparkleIcon className="mt-1 text-[#00008b]" size={24} />
              <p className="text-gray-800 text-base leading-relaxed">
                <strong>Para os alunos</strong> – oferecemos cursos, projetos e
                capacitações que desenvolvem habilidades essenciais para o
                mercado. Além disso, você pode se candidatar a vagas exclusivas
                de empresas parceiras.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <SparkleIcon className="mt-1 text-[#00008b]" size={24} />
              <p className="text-gray-800 text-base leading-relaxed">
                <strong>Para as empresas</strong> – disponibilizamos um espaço
                para divulgar vagas e encontrar talentos capacitados, preparados
                com uma formação de excelência alinhada às demandas atuais.
              </p>
            </div>
          </div>

          <p className="text-gray-800 text-base leading-relaxed text-justify mb-8">
            Seja você um aluno em busca da sua primeira oportunidade ou uma
            empresa em busca de talentos, a{" "}
            <strong>Universidade Integra</strong> está aqui para fazer essa
            ponte.
          </p>

          <div className="flex justify-center">
            <Button
              onClick={handleNavigate}
              className="bg-[#00008b] hover:bg-blue-800 text-white px-8 py-4 text-lg font-semibold shadow-lg rounded-lg transition-all h-12 duration-300"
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
