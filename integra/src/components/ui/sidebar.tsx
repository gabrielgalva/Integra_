"use client";

import { Linkedin } from "lucide-react";
import Image from "next/image";
import Discord from "@/assets/discord.png";

export default function Sidebar() {
  return (
    <aside className="bg-[#00008b] text-white w-80 min-h-screen p-8 flex flex-col gap-8 rounded-tr-3xl rounded-br-3xl shadow-lg">
      <div>
        <h2 className="text-xl font-bold mb-6 tracking-tight">
          Canais Oficiais
        </h2>
        <div className="flex flex-col gap-5">
          <a
            href="https://www.linkedin.com/NextGen"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-blue-200 transition"
          >
            <span className="bg-white/10 p-2 rounded-full">
              <Linkedin size={24} />
            </span>
            <span className="text-base underline break-all">
              linkedin.com/NextGen
            </span>
          </a>
          <a
            href="https://discord.gg/nextgen"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-blue-200 transition"
          >
            <span className="bg-white/10 p-2 rounded-full">
              <Image src={Discord} alt="Discord" width={24} height={24} />
            </span>
            <span className="text-base underline break-all">
              discord.gg/nextgen
            </span>
          </a>
        </div>
      </div>
      <div className="mt-10 bg-white/10 rounded-xl p-5 text-base text-white font-medium shadow-inner">
        <span>
          Clique nos links e faça parte dessa experiência prática que vai
          impulsionar sua carreira!
        </span>
      </div>
    </aside>
  );
}
