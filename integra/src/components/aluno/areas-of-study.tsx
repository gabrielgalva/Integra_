import React from "react";
import Image from "next/image";
import Link from "next/link";
import TecnologiaImg from "@/assets/Frontend.png"; // Usando uma das imagens existentes

const areas = [
  {
    title: "Curso de Tecnologia",
    path: "/Tecnologia",
    image: TecnologiaImg,
    description:
      "Formação completa em Frontend, Backend e Banco de Dados integrados.",
  },
];

const AreasEstudo = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-1 gap-6 p-12 justify-center">
      {areas.map((area, index) => (
        <Link key={index} href={area.path}>
          <div className="bg-white rounded-xl shadow p-4 text-center cursor-pointer hover:shadow-lg transition-shadow max-w-md mx-auto">
            <Image
              src={area.image}
              alt={area.title}
              width={400}
              height={200}
              className="rounded-md object-cover mx-auto mb-4"
            />
            <h3 className="text-xl font-semibold text-[#00008b] mb-2">
              {area.title}
            </h3>
            <p className="text-gray-600">{area.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default AreasEstudo;
