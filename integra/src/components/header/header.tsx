"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleUser } from "lucide-react";
import Image from "next/image";
import Logo from "@/assets/LogoI.png";
import Brasao from "@/assets/Brasao.png"; // ✅ nova imagem

interface LinkItem {
  href: string;
  label: string;
}

interface HeaderProps {
  links?: LinkItem[];
  showAvatar?: boolean;
}

const Header: React.FC<HeaderProps> = ({ links = [], showAvatar = false }) => {
  const pathname = usePathname();

  return (
    <header className="relative flex justify-between items-center h-16 px-6 bg-[#00008b]">
      {/* Logo esquerda */}
      <div className="flex items-center">
        <Image
          src={Logo}
          alt="Logo Universidade Integra"
          width={180}
          height={100}
          className="object-contain"
        />
      </div>

      {/* Imagem central */}
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <Image
          src={Brasao}
          alt="Brasão"
          width={100}
          height={100}
          className="object-contain"
        />
      </div>

      {/* Links e Avatar à direita */}
      <div className="flex items-center gap-8">
        <nav className="flex mr-4 items-center gap-6">
          {links.map((link, index) => (
            <Link key={index} href={link.href}>
              <span
                className={`cursor-pointer text-xl text-white pb-1 transition-all duration-200 ${
                  pathname.toLowerCase() === link.href.toLowerCase()
                    ? "border-b-2 border-white"
                    : "hover:border-b-2 hover:border-gray-300"
                }`}
              >
                {link.label}
              </span>
            </Link>
          ))}
        </nav>

        {showAvatar && (
          <div className="w-10 h-10 flex items-center justify-center">
            <CircleUser color="white" size={28} />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
