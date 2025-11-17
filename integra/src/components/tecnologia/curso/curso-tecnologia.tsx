import React from "react";
import Image from "next/image";
import Link from "next/link";
import Frontend from "@/assets/Frontend.png";
import Backend from "@/assets/Backend.png";
import Database from "@/assets/DB.png";

const especializacoes = [
  {
    path: "/Tecnologia/Aulas?area=Frontend",
    image: Frontend,
    title: "Frontend",
    description: "React, Next.js, TypeScript",
  },
  {
    path: "/Tecnologia/Aulas?area=Backend",
    image: Backend,
    title: "Backend",
    description: "Node.js, APIs, Arquitetura",
  },
  {
    path: "/Tecnologia/Aulas?area=Database",
    image: Database,
    title: "Banco de Dados",
    description: "SQL, NoSQL, Otimização",
  },
];

const CursoTecnologia = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 p-12">
      {especializacoes.map((area, index) => (
        <Link key={index} href={area.path}>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-105">
            <Image
              src={area.image}
              alt={area.title}
              width={200}
              height={200}
              className="rounded-md object-cover mx-auto mb-4"
            />
            <h3 className="text-xl font-bold text-[#00008b] mb-2">
              {area.title}
            </h3>
            <p className="text-gray-600 text-sm">{area.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default CursoTecnologia;
