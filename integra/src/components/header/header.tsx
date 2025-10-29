"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleUser } from "lucide-react";
import Image from "next/image";
import Logo from "@/assets/LogoI.png";
import Brasao from "@/assets/Brasao.png";
import SmartNotifications from "@/components/notifications/smart-notifications";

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
          alt="Brasão Universidade"
          width={40}
          height={40}
          className="object-contain"
        />
      </div>

      {/* Navigation links e ações do usuário */}
      <div className="flex items-center space-x-6">
        {links.length > 0 && (
          <nav className="flex space-x-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-white hover:text-blue-200 transition-colors font-medium ${
                  pathname === link.href ? "text-blue-200" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        {/* Notificações inteligentes */}
        {showAvatar && <SmartNotifications />}

        {/* Avatar do usuário */}
        {showAvatar && (
          <div className="flex items-center">
            <CircleUser className="w-8 h-8 text-white hover:text-blue-200 cursor-pointer transition-colors" />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
