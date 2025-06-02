import React from "react";
import Image from "next/image";
import Link from "next/link";
import C from "@/assets/c.png";
import Python from "@/assets/python.png";
import Java from "@/assets/java.png";

const areas = [
  {
    path: "/Backend/Aulas",
    image: C,
  },
  {
    path: "/Backend/Aulas",
    image: Python,
  },
  {
    path: "/Backend/Aulas",
    image: Java,
  },
];

const Curso = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-60 p-12">
      {areas.map((area, index) => (
        <Link key={index} href={area.path}>
          <div className="bg-white rounded-xl shadow p-4 text-center cursor-pointer hover:shadow-lg transition-shadow">
            <Image
              src={area.image}
              alt="Curso"
              width={400}
              height={200}
              className="rounded-md object-cover mx-auto mb-4"
            />
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Curso;
