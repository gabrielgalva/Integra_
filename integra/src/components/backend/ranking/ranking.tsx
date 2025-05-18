"use client";

import { Button } from "@/components/ui/button";
import React from "react";

const Ranking = ({ onButtonClick }: { onButtonClick: () => void }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      <div className="bg-[#00008b] text-white p-8 rounded-lg shadow-lg max-w-5xl">
        <h1 className="text-3xl font-bold mb-6">Ranking dos Alunos</h1>
        <p className="text-lg mb-4">
          Como parte do nosso compromisso em fortalecer a conexão entre alunos e
          empresas, desenvolvemos um ranking mensal que destaca os estudantes
          mais engajados em nossos cursos e projetos.
        </p>
        <p className="text-lg mb-4">
          Os participantes serão avaliados cuidadosamente por nossa equipe,
          considerando seu desempenho, dedicação e evolução. Após essa análise
          minuciosa, os perfis dos alunos mais oferecidos serão disponibilizados
          para as empresas parceiras da Uninassau.
        </p>
        <p className="text-lg mb-4">
          Os 10 primeiros apresentados no ranking terão seus perfis destacados e
          direcionados diretamente às empresas que estão em busca de novos
          talentos e prontos para contratar.
        </p>
      </div>
      <Button
        onClick={onButtonClick}
        className="mt-6 bg-[#00008b] text-white w-96 h-14 rounded-lg font-bold hover:bg-white hover:text-[#00008b] border-2 border-[#00008b] transition"
      >
        Clique para verificar o ranking mensal
      </Button>
    </div>
  );
};

export default Ranking;
