import React from "react";
import Image from "next/image";
import Link from "next/link";
import Backend from "@/assets/Backend.png";
import Frontend from "@/assets/Frontend.png";
import BD from "@/assets/DB.png";

const areas = [
  {
    title: "Desenvolvimento Frontend",
    path: "/Frontend",
    image: Frontend,
    description: "Interface do usuário com React, Next.js e design responsivo.",
  },
  {
    title: "Desenvolvimento Backend",
    path: "/Backend",
    image: Backend,
    description:
      "Capacitação em APIs, banco de dados, lógica de negócio e .NET.",
  },
  {
    title: "Banco de Dados",
    path: "/Database",
    image: BD,
    description: "Modelagem, SQL, performance e segurança de dados.",
  },
];

const AreasEstudo = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-12">
      {areas.map((area, index) => (
        <Link key={index} href={area.path}>
          <div className="bg-white rounded-xl shadow p-4 text-center cursor-pointer hover:shadow-lg transition-shadow">
            <Image
              src={area.image}
              alt={area.title}
              width={300}
              height={200}
              className="rounded-md object-cover mx-auto mb-4"
            />
            <h3 className="text-lg font-semibold mb-2">{area.title}</h3>
            <p className="text-sm text-gray-600">{area.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default AreasEstudo;
