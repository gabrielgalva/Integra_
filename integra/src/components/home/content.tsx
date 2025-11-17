"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/assets/Brasao.png";
import { User, Building, GraduationCap, ArrowRight } from "lucide-react";

const Content = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200 px-4">
      <div className="relative z-10 w-full max-w-4xl">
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
              Bem-vindo à Integra
            </CardTitle>
            <p className="text-sm text-gray-600 text-center mt-2 max-w-md">
              Conectando universidades, estudantes e empresas em uma única
              plataforma.
            </p>
          </CardHeader>
          <CardContent className="pt-8 pb-10 px-6 sm:px-10">
            <hr className="mb-6 border-blue-200" />

            <p className="text-lg text-gray-800 mb-8 leading-relaxed text-center">
              <span className="font-bold text-[#00008b]">Integra</span> é uma
              iniciativa da{" "}
              <span className="font-semibold text-blue-700">Uninassau</span> que
              transforma vidas por meio da{" "}
              <span className="font-medium text-blue-800">educação</span> e{" "}
              <span className="font-medium text-blue-800">inovação</span>.
            </p>

            {/* Seção de tipos de usuário */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-200">
                <User className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h3 className="font-semibold text-blue-900 mb-1">Estudantes</h3>
                <p className="text-sm text-blue-700">
                  Cursos de Tecnologia completos
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center border border-green-200">
                <Building className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h3 className="font-semibold text-green-900 mb-1">Empresas</h3>
                <p className="text-sm text-green-700">
                  Encontre os melhores talentos
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center border border-purple-200">
                <GraduationCap className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <h3 className="font-semibold text-purple-900 mb-1">
                  Universidades
                </h3>
                <p className="text-sm text-purple-700">
                  Gestão acadêmica completa
                </p>
              </div>
            </div>

            {/* Botões de ação */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
              <Link href="/Login" className="w-full sm:w-auto">
                <Button
                  className="bg-[#00008b] hover:bg-blue-900 text-white px-8 py-3 text-lg font-semibold shadow-md rounded-xl transition-all duration-300 w-full sm:w-auto"
                  size="lg"
                >
                  Entrar na Plataforma
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>

              <Link href="/Register" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="border-2 border-[#00008b] text-[#00008b] hover:bg-blue-50 px-8 py-3 text-lg font-semibold rounded-xl transition-all duration-300 w-full sm:w-auto"
                  size="lg"
                >
                  Criar Conta Gratuita
                </Button>
              </Link>
            </div>

            <div className="text-center">
              <Link href="/Project">
                <Button
                  variant="ghost"
                  className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-6 py-2 font-medium"
                >
                  Saiba mais sobre o projeto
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
