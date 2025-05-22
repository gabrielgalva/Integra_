"use client";

import React from "react";
import Sidebar from "./sidebar";

export default function NextgenContent() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f8fafc] via-white to-[#e0e7ff]">
      <Sidebar />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-10">
        <section className="bg-white rounded-2xl shadow-xl max-w-3xl w-full p-10 mb-10">
          <h1 className="text-4xl font-extrabold text-[#00008b] mb-4 tracking-tight">
            NextGen
          </h1>
          <p className="text-lg text-gray-700 mb-2">
            Para participar dos projetos do{" "}
            <span className="font-semibold text-[#00008b]">NextGen Work</span>,
            acesse nossos canais de comunicação oficiais. Lá você encontrará
            todas as informações sobre novos desafios, equipes, oportunidades e
            interações com outros participantes.
          </p>
        </section>
        <section className="bg-white rounded-2xl shadow-xl max-w-3xl w-full p-10">
          <h2 className="text-2xl font-bold text-[#00008b] mb-6">
            O que você encontrará em nossos canais?
          </h2>
          <ul className="list-none space-y-4">
            <li className="flex items-center gap-3">
              <span className="inline-block w-8 h-8 bg-blue-100 text-[#00008b] rounded-full flex items-center justify-center text-xl font-bold">
                📋
              </span>
              <span className="text-base text-gray-800">
                Projetos disponíveis e como se inscrever
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-block w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xl font-bold">
                📢
              </span>
              <span className="text-base text-gray-800">
                Comunicados e novidades sobre o programa
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-block w-8 h-8 bg-yellow-100 text-yellow-700 rounded-full flex items-center justify-center text-xl font-bold">
                🤝
              </span>
              <span className="text-base text-gray-800">
                Interação com outros estudantes e mentores
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-block w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center text-xl font-bold">
                💬
              </span>
              <span className="text-base text-gray-800">
                Suporte e dúvidas sobre o funcionamento do NextGen Work
              </span>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
