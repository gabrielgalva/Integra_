"use client";

import { Linkedin } from "lucide-react";
import Image from "next/image";
import Discord from "@/assets/discord.png";


export default function Sidebar() {
  return (
    <div className="bg-[#00008b] text-white w-80 min-h-screen p-6 flex flex-col gap-6">
      <div>
        <div className="flex gap-4 mb-3 ml-1">
          <Linkedin />
          <h5 className="text-sm mt-1">https://www.linkedin.com/NextGen</h5>
        </div>
        <div className="flex gap-4">
          <Image src={Discord} alt="Discord" width={30} height={30} />
          <h5 className="text-sm mt-1">https://discord.gg/nextgen</h5>
        </div>
      </div>
      <p className="mt-12 p-4">
        Clique nos links e faça <br /> parte dessa experiência <br /> prática
        que vai <br />
        contribuir sua carreira!
      </p>
    </div>
  );
}
