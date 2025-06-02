import React from "react";
import Image from "next/image";
import Link from "next/link";
import Reactjs from "@/assets/Reactjs.png";
import Javascript from "@/assets/javascript.png";
import Next from "@/assets/next.png";

const areas = [
  {
    path: "/Frontend/Aulas",
    image: Reactjs,
  },
  {
    path: "/Frontend/Aulas",
    image: Javascript,
  },
  {
    path: "/Frontend/Aulas",
    image: Next,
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
