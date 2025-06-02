"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/assets/Brasao.png";

const Content = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200 px-4">
      <div className="relative z-10 w-full max-w-3xl">
        <Card className="shadow-2xl border border-blue-200 bg-white/90 backdrop-blur-xl rounded-2xl">
          <CardHeader className="flex flex-col items-center pb-0 pt-10">
            <Image
              src={Logo}
              alt="Logo Universidade Integra"
              width={90}
              height={90}
              className="mb-4 drop-shadow-md"
              priority
            />
            <CardTitle className="text-4xl font-extrabold text-[#00008b] text-center tracking-tight">
              Bem-vindo à Integre
            </CardTitle>
            <p className="text-sm text-gray-600 text-center mt-2 max-w-md">
              Conectando estudantes, empresas e oportunidades em um só lugar.
            </p>
          </CardHeader>
          <CardContent className="pt-8 pb-10 px-6 sm:px-10">
            <hr className="mb-6 border-blue-200" />
            <p className="text-lg text-gray-800 mb-6 leading-relaxed text-center">
              <span className="font-bold text-[#00008b]">Integre</span> é uma
              iniciativa da{" "}
              <span className="font-semibold text-blue-700">Uninassau</span> que
              transforma vidas por meio da{" "}
              <span className="font-medium text-blue-800">educação</span> e{" "}
              <span className="font-medium text-blue-800">inovação</span>.
              <br />
              <br />
              Nosso objetivo é oferecer um ensino de qualidade, unindo teoria e
              prática para preparar os alunos para os desafios do mercado de
              trabalho.
              <br />
              <br />
              Com estrutura moderna e corpo docente qualificado, promovemos um
              ambiente inclusivo e inspirador, valorizando o desenvolvimento
              acadêmico, profissional e humano.
            </p>
            <div className="flex justify-center">
              <Link href="/Project">
                <Button
                  className="bg-[#00008b] hover:bg-blue-900 text-white px-10 py-4 text-lg font-semibold shadow-md rounded-xl transition-all w-64 duration-300"
                  size="lg"
                >
                  Saiba mais
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Content;
