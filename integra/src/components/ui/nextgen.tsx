"use client";

import React from "react";
import Sidebar from "./sidebar";

export default function NextgenContent() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f8fafc] via-white to-[#e0e7ff]">
      <Sidebar />
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Bloco introdutório */}
        <section className="bg-white rounded-2xl shadow-xl max-w-4xl w-full p-10 mb-12">
          <h1 className="text-4xl font-bold text-[#00008b] mb-6">
            Programa NextGen Work
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            O <span className="font-semibold text-[#00008b]">NextGen Work</span>{" "}
            é um programa que visa conectar estudantes a projetos desafiadores e
            oportunidades reais de aprendizado. Para participar, acesse nossos
            canais oficiais de comunicação, onde estão disponíveis todas as
            orientações, informações sobre as equipes, novidades e suporte
            contínuo ao longo da sua jornada.
          </p>
        </section>

        {/* Bloco com tópicos */}
        <section className="bg-white rounded-2xl shadow-xl max-w-4xl w-full p-10">
          <h2 className="text-2xl font-semibold text-[#00008b] mb-8">
            Através de nossos canais, você terá acesso a:
          </h2>
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#e0e7ff] text-[#00008b] rounded-full flex items-center justify-center text-xl">
                📋
              </div>
              <p className="text-gray-800 text-base leading-snug">
                Lista atualizada de projetos disponíveis e instruções para
                inscrição.
              </p>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#d1fae5] text-green-800 rounded-full flex items-center justify-center text-xl">
                📢
              </div>
              <p className="text-gray-800 text-base leading-snug">
                Comunicados institucionais e atualizações sobre o programa.
              </p>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#fef3c7] text-yellow-800 rounded-full flex items-center justify-center text-xl">
                🤝
              </div>
              <p className="text-gray-800 text-base leading-snug">
                Espaços para colaboração e troca de experiências com colegas e
                mentores.
              </p>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#ede9fe] text-purple-800 rounded-full flex items-center justify-center text-xl">
                💬
              </div>
              <p className="text-gray-800 text-base leading-snug">
                Suporte técnico e esclarecimento de dúvidas sobre o
                funcionamento do programa.
              </p>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
