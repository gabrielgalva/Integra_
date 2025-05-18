"use client";

import React from "react";
import Image from "next/image";
import RelatorioImage from "@/assets/relatorio.png";

const Relatorio = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl p-4 font-bold text-[#00008b] mb-6 ">
        Relatório de jovens que foram contratados após a adesão da integre:
      </h1>
      <div className="flex justify-center">
        <Image
          src={RelatorioImage}
          alt="Relatório de desempenho"
          width={900}
          height={400}
          className="rounded-lg shadow"
        />
      </div>
    </div>
  );
};

export default Relatorio;
