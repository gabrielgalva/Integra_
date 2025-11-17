"use client";

import Header from "@/components/header/header";
import Logo from "@/assets/Brasao.png";
import Image from "next/image";
import LoginUnificado from "@/components/auth/login-unificado";

export default function LoginGeral() {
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
              Acesse sua conta
            </h2>
            <p className="text-blue-200 text-lg">Entre na plataforma Integra</p>
          </div>
        </aside>

        <main className="w-1/2 flex items-center justify-center p-12 bg-white">
          <LoginUnificado />
        </main>
      </div>
    </div>
  );
}
