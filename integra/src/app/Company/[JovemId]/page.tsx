"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Undo2 } from "lucide-react";
import Header from "@/components/header/header";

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
        periodo: "",
      },
    ],
  };

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-gray-50 p-8 md:p-16">
        <Button
          onClick={() => router.push("/Company")}
          className="mb-8 w-20 flex items-center h-14 gap-2 bg-[#00008b] text-white hover:bg-blue-900"
        >
          <Undo2 size={18} />
        </Button>

        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-extrabold text-[#00008b] mb-8 text-center">
            Detalhes do Participante
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-[#00008b] border-b-2 border-[#00008b] pb-2">
                Informações Pessoais
              </h2>
              <p>
                <span className="font-semibold">Nome:</span> {aluno.nome}
              </p>
              <p>
                <span className="font-semibold">Idade:</span> {aluno.idade} anos
              </p>
              <p>
                <span className="font-semibold">Gênero:</span> {aluno.genero}
              </p>
              <p>
                <span className="font-semibold">Email:</span>{" "}
                <a
                  href={`mailto:${aluno.email}`}
                  className="text-[#00008b] hover:underline"
                >
                  {aluno.email}
                </a>
              </p>
              <p>
                <span className="font-semibold">Localização:</span>{" "}
                {aluno.localizacao}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-[#00008b] border-b-2 border-[#00008b] pb-2">
                Objetivo
              </h2>
              <p className="text-justify leading-relaxed">{aluno.objetivo}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-[#00008b] border-b-2 border-[#00008b] pb-2">
                Habilidades
              </h2>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                {aluno.habilidades.map((habilidade, idx) => (
                  <li key={idx}>{habilidade}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-[#00008b] border-b-2 border-[#00008b] pb-2">
                Educação
              </h2>
              <p className="font-semibold">{aluno.educacao.curso}</p>
              <p>{aluno.educacao.instituicao}</p>
              <p className="text-gray-600">{aluno.educacao.periodo}</p>
            </section>

            <section className="space-y-3 md:col-span-2">
              <h2 className="text-xl font-semibold text-[#00008b] border-b-2 border-[#00008b] pb-2">
                Contato
              </h2>
              <p>
                GitHub:{" "}
                <a
                  href={`https://${aluno.contato.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00008b] hover:underline"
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
                  className="text-[#00008b] hover:underline"
                >
                  {aluno.contato.linkedin}
                </a>
              </p>
            </section>

            <section className="space-y-3 md:col-span-2">
              <h2 className="text-xl font-semibold text-[#00008b] border-b-2 border-[#00008b] pb-2">
                Experiência Profissional
              </h2>
              <div className="space-y-4">
                {aluno.experiencia.map((exp, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-gray-100 rounded-lg border border-gray-200"
                  >
                    <p className="font-semibold text-[#00008b]">
                      {exp.empresa}
                    </p>
                    <p>{exp.cargo}</p>
                    {exp.periodo && (
                      <p className="text-gray-600 italic">{exp.periodo}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
