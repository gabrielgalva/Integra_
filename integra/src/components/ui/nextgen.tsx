"use client";

import React from "react";
import Sidebar from "./sidebar";

export default function NextgenContent() {
  return (
    <div className="flex  min-h-screen">
      <Sidebar />
      <div className="flex flex-col p-4">
        <div className="flex  p-10 text-black">
          <div className="">
            <h1 className="text-3xl font-bold mb-4">NextGen</h1>
            <p className="text-lg max-w-3xl">
              Para participar dos projetos do NextGen Work , você precisa
              acessar nossos canais de comunicação oficiais . Lá, você
              encontrará todas as informações sobre novos desafios, <br />
              equipes, oportunidades e interações com outros participantes.
            </p>
          </div>
        </div>
        <div className="p-10 text-black">
          <div className="mb-16">
            <h1 className="text-xl font-bold mb-6">
              {" "}
              O que você encontrará em nossos canais?
            </h1>
            <ul className="list-disc pl-5 space-y-2">
              <li>Projetos disponíveis e como se inscrever</li>
              <li>Comunicados e novidades sobre o programa</li>

              <li>Interação com outros estudantes e mentores</li>
              <li>Suporte e dúvidas sobre o funcionamento do NextGen Work</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
