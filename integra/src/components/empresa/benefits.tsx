import React from "react";
import ContentLayout from "../content/content";

const Benefits = () => {
  return (
    <div className=" flex p-10 gap-40">
      <ContentLayout>
        <div className=" p-4 flex mt-10 gap-6 w-[920px] h-[240px]">
          <h1 className="text-3xl p-2  mt-6 font-bold ">
            Benefícios <br /> para sua empresa:
          </h1>
          <p className="text-md">
            <strong>Banco de talentos</strong> – Acesse um grupo de jovens
            preparado por meio de cursos e projetos alinhados às demandas do
            mercado. <br />
            <strong>Divulgação de vagas</strong> – Publique oportunidades
            diretamente para estudantes das áreas relevantes. <br />{" "}
            <strong>Processo seletivo</strong> otimizado – Encontre candidatos
            capacitados e motivados para crescer junto com sua empresa. <br />{" "}
            <strong>Impacto social e inovação</strong> – Contribua para a
            formação de novos profissionais e impulsione a inovação dentro do
            seu negócio.
          </p>
          <p></p>
        </div>
      </ContentLayout>
    </div>
  );
};

export default Benefits;
