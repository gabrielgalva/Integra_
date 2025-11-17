"use client";

import RegisterUnificado from "@/components/auth/register-unificado";
import Header from "@/components/header/header";
import Logo from "@/assets/Brasao.png";
import Image from "next/image";

export default function RegisterGeral() {
  return (
    <div>
      <Header />
      <div className="flex min-h-screen">
        <aside className="w-1/2 bg-[#00008b] flex items-center justify-center p-12">
          <div className="text-center">
            <Image
              src={Logo}
              alt="Logo"
              width={240}
              height={240}
              className="object-contain mx-auto mb-6"
            />
            <h2 className="text-white text-2xl font-bold mb-4">
              Bem-vindo à Integra
            </h2>
            <p className="text-blue-200 text-lg">
              Conectando universidades, estudantes e empresas
            </p>
          </div>
        </aside>

        <main className="w-1/2 flex items-center justify-center p-12 bg-white">
          <RegisterUnificado />
        </main>
      </div>
    </div>
  );
}
