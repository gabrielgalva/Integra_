"use client";
import Content from "@/components/aluno/about-project";
import AreasEstudo from "@/components/aluno/areas-of-study";
import Header from "@/components/header/header";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Aluno() {
  const links = [
    { href: "/", label: "Inicio" },
    { href: "/Project", label: "Projeto" },
  ];

  return (
    <div>
      <Header links={links} />
      <div className="container mx-auto p-4">
        <div className="mb-6">
          <Link href="/">
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Voltar ao início
            </Button>
          </Link>
        </div>
        <Content
          setActiveTab={function (): void {
            throw new Error("Function not implemented.");
          }}
        />
        <AreasEstudo />

        {/* Call to action para registro */}
        <div className="text-center mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="text-xl font-semibold text-[#00008b] mb-4">
            Pronto para começar?
          </h3>
          <p className="text-gray-700 mb-6">
            Cadastre-se agora e comece sua jornada na área de Tecnologia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/Register">
              <Button className="bg-[#00008b] text-white hover:bg-blue-800 px-8 py-3">
                Criar Conta de Estudante
              </Button>
            </Link>
            <Link href="/Login">
              <Button
                variant="outline"
                className="border-[#00008b] text-[#00008b] hover:bg-blue-50 px-8 py-3"
              >
                Já tenho conta
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
