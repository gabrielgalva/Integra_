import React from "react";
import ContentLayout from "../content/content";
import Image from "next/image";
import Logo from "@/assets/Brasao.png";

const Content = () => {
  return (
    <div className="  flex p-28 gap-40">
      <Image
        src={Logo}
        alt="Logo Universidade Integra"
        width={400}
        className="object-contain"
      />
      <ContentLayout>
        <div className=" p-4 w-[660px] h-[400px]">
          <h1 className="text-4xl mt-4 font-bold mb-10 text-[#00008b]">
            Bem-vindo à Integre
          </h1>
          <p className="text-lg">
            A Integre é um projeto fornecido pela Uninassau que transforma vidas
            por meio da educação e inovação. Nosso objetivo é oferecer ensino de
            qualidade, unindo teoria e prática para preparar os alunos para os
            desafios do mercado de trabalho. Com uma estrutura moderna e um
            corpo docente qualificado, proporcionamos um ambiente inclusivo e
            inspirador, que valoriza o desenvolvimento acadêmico, profissional e
            humano. Acreditamos que a educação é a base para construir um futuro
            melhor, e por isso, formamos profissionais prontos para liderar com
            ética, conhecimento e propósito.
          </p>
        </div>
      </ContentLayout>
    </div>
  );
};

export default Content;
