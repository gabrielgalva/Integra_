import React from "react";
import ContentLayout from "../content/content";
import Image from "next/image";
import Logo from "@/assets/Universidade.png";

const Content = () => {
  return (
    <div className=" flex p-10 gap-40">
      <Image
        src={Logo}
        alt="Logo Universidade Integra"
        width={250}
        height={250}
        className="object-contain"
      />
      <ContentLayout>
        <div className=" p-4 w-[660px] h-[200px]">
          <h1 className="text-2xl  font-bold mb-6">
            Bem-vindo à Universidade Integra
          </h1>
          <p className="text-md">
            Há 85 anos, a Integra transforma vidas por meio da educação e
            inovação, oferecendo ensino de qualidade para preparar os alunos
            para o mercado de trabalho. Com uma estrutura moderna e um corpo
            docente qualificado, proporcionamos um ambiente inclusivo e
            inspirador, unindo teoria e prática para formar profissionais
            preparados para os desafios do futuro.
          </p>
          <p></p>
        </div>
      </ContentLayout>
    </div>
  );
};

export default Content;
