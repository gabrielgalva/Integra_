import React from "react";
import ContentLayout from "../content/content";
import { Button } from "../ui/button";
import Logo from "@/assets/Brasao.png";
import Image from "next/image";
interface SobreProjetoProps {
  setActiveTab: (tab: string) => void;
}

const SobreProjeto: React.FC<SobreProjetoProps> = ({ setActiveTab }) => {
  return (
    <div className="flex items-center justify-center px-4 py-12 bg-gray-50 min-h-screen">
      <ContentLayout>
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl font-bold mb-6 text-[#00008b] leading-tight">
              O seu caminho para o mercado de trabalho começa aqui!
            </h1>

            <p className="text-lg text-gray-800 leading-relaxed mb-8">
              Como estudante, você terá acesso à página de{" "}
              <strong>Áreas</strong>, onde poderá explorar diferentes campos
              profissionais. Dentro de cada área, encontrará{" "}
              <strong>cursos e projetos</strong> desenvolvidos para aprimorar
              suas habilidades e prepará-lo para o mercado. Além disso, poderá
              se candidatar a{" "}
              <strong>vagas de empresas parceiras homologadas</strong> de acordo
              com sua área de estudo — conectando você diretamente às melhores
              oportunidades da sua carreira.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 mb-10  mt-20">
              <div className="flex items-center space-x-3">
                <div className="bg-[#00008b] text-white p-3 rounded-full mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 20h9"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v16"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 6h7a2 2 0 012 2v8a2 2 0 01-2 2H3V6z"
                    />
                  </svg>
                </div>
                <span className="font-semibold text-gray-700">
                  Cursos de Qualidade
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-[#00008b] text-white p-3  rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12h6"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v6"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5h18v14H3V5z"
                    />
                  </svg>
                </div>
                <span className="font-semibold text-gray-700">
                  Projetos Práticos
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-[#00008b] text-white  p-3 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 12v6"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 6h8v4H8z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 10V6a2 2 0 012-2h8a2 2 0 012 2v4"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 14h18v6H3v-6z"
                    />
                  </svg>
                </div>
                <span className="font-semibold text-gray-700">
                  Vagas Garantidas
                </span>
              </div>
            </div>

            <div className="flex justify-center md:justify-start mb-6 h-14">
              <Button
                onClick={() => setActiveTab("areas")}
                className="bg-[#00008b] text-white h-14 mt-10 hover:bg-blue-900 transition-colors px-8 py-3 text-lg rounded-lg shadow-md"
              >
                Venha participar desse projeto você também!
              </Button>
            </div>
          </div>

          <div className="flex justify-center bg-[#00008b] h-[700px] rounded-lg shadow-lg">
            <Image
              src={Logo}
              alt="Logo Integre"
              width={300}
              height={300}
              className="object-contain"
            />
          </div>
        </div>
      </ContentLayout>
    </div>
  );
};

export default SobreProjeto;
