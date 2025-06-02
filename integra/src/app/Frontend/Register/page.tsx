"use client";

import RegisterFront from "@/components/frontend/register-front";
import Image from "next/image";
import React from "react";
import Header from "@/components/header/header";
import Logo from "@/assets/Brasao.png";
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
          <RegisterFront redirectPath="" />
        </main>
      </div>
    </div>
  );
}
