"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Undo2 } from "lucide-react";

export default function AlunoDetailsPage() {
  const router = useRouter();

  const aluno = {
    nome: "Juliana Camilo de Barros",
    idade: 21,
    genero: "Feminino",
    email: "julianacamilodebarros@gmail.com",
    localizacao: "Recife, Pernambuco",
    objetivo:
      "Atuar como desenvolvedora, ampliar meus conhecimentos na base fundamental de programação, hard skills, soft skills, crescimento e prospecção na carreira profissional.",
    contato: {
      github: "github.com/julianacamilo",
      linkedin: "https://www.linkedin.com/in/juliana-camilo-396912258",
    },
    habilidades: [
      "Conhecimentos em React, Next.js, TypeScript",
      "Conhecimentos em Node.js, APIs REST",
      "Conhecimentos em SQL e NoSQL",
      "Metodologias Ágeis - Scrum",
    ],
    educacao: {
      curso: "Sistemas de Informação",
      instituicao: "Universidade Maurício de Nassau",
      periodo: "Fevereiro de 2022 - Dezembro de 2025",
    },
    experiencia: [
      {
        empresa: "Avanade Brasil",
        cargo: "Associate Full-Stack Development (Júnior)",
        periodo: "Fevereiro 2024 - Fevereiro 2025",
      },
      {
        empresa: "Avanade Brasil",
        cargo:
          "Sr Associate Intelligent Automation Software Engineering (Março 2025 - Até o momento)",
      },
    ],
  };

  return (
    <div className="p-16 mx-auto flex gap-12 space-y-4">
      <Button
        onClick={() => router.push("/Company")}
        className="bg-[#00008b] text-white hover:bg-blue-800 w-20 mb-6"
      >
        <Undo2 />
      </Button>
      <div className="border shadow p-6 rounded-xl bg-white">
        <h2 className="text-2xl font-bold text-[#00008b] mb-6">
          Visualize os dados do aluno selecionado
        </h2>
        <div className="grid grid-cols-2 gap-8">
          {/* Informações Pessoais */}
          <div>
            <h3 className="text-lg font-bold text-[#00008b] mb-4">
              Informações Pessoais
            </h3>
            <p>Nome: {aluno.nome}</p>
            <p>Idade: {aluno.idade} anos</p>
            <p>Gênero: {aluno.genero}</p>
            <p>Email: {aluno.email}</p>
            <p>Localização: {aluno.localizacao}</p>
          </div>

          {/* Habilidades */}
          <div>
            <h3 className="text-lg font-bold text-[#00008b] mb-4">
              Habilidades
            </h3>
            <ul className="list-disc pl-5">
              {aluno.habilidades.map((habilidade, index) => (
                <li key={index}>{habilidade}</li>
              ))}
            </ul>
          </div>

          {/* Objetivo */}
          <div className=" w-80">
            <h3 className="text-lg font-bold w-10 text-[#00008b]  mb-4">
              Objetivo
            </h3>
            <p>{aluno.objetivo}</p>
          </div>

          {/* Contato */}

          {/* Educação */}
          <div>
            <h3 className="text-lg font-bold text-[#00008b]  mb-4">Educação</h3>
            <p>{aluno.educacao.curso}</p>
            <p>{aluno.educacao.instituicao}</p>
            <p>{aluno.educacao.periodo}</p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-[#00008b]  mb-4">Contato</h3>
            <p>
              GitHub:{" "}
              <a
                href={`https://${aluno.contato.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:underline"
              >
                {aluno.contato.github}
              </a>
            </p>
            <p>
              LinkedIn:{" "}
              <a
                href={aluno.contato.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:underline"
              >
                {aluno.contato.linkedin}
              </a>
            </p>
          </div>
          {/* Experiência Profissional */}
          <div>
            <h3 className="text-lg font-bold  text-[#00008b] mb-4">
              Experiência Profissional
            </h3>
            {aluno.experiencia.map((exp, index) => (
              <div key={index} className="mb-4">
                <p className="font-medium">{exp.empresa}</p>
                <p>{exp.cargo}</p>
                <p>{exp.periodo}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
