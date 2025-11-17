"use client";

import Image from "next/image";
import React from "react";
import Header from "@/components/header/header";
import Logo from "@/assets/Brasao.png";
import RegisterTecnologia from "@/components/tecnologia/register-tecnologia";

export default function Register() {
  return (
    <div>
      <Header />
      <div className="flex min-h-screen">
        <aside className="w-1/2 bg-[#00008b] flex items-center justify-center p-12">
          <Image
            src={Logo}
            alt="Logo"
            width={240}
            height={240}
            className="object-contain"
          />
        </aside>

        <main className="w-1/2 flex items-center justify-center p-12 bg-white">
          <RegisterTecnologia />
        </main>
      </div>
    </div>
  );
}
