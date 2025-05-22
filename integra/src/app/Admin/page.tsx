"use client";
import { useState } from "react";
import Header from "@/components/header/header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const initialStudents = [
  { status: "PENDENTE", ranking: "001", aluno: "ALUNO001", area: "BACKEND" },
  { status: "PENDENTE", ranking: "002", aluno: "ALUNO002", area: "FRONTEND" },
  { status: "PENDENTE", ranking: "003", aluno: "ALUNO003", area: "BACKEND" },
  { status: "PENDENTE", ranking: "004", aluno: "ALUNO004", area: "FRONTEND" },
  { status: "PENDENTE", ranking: "005", aluno: "ALUNO005", area: "BACKEND" },
  { status: "PENDENTE", ranking: "006", aluno: "ALUNO006", area: "BACKEND" },
  { status: "PENDENTE", ranking: "007", aluno: "ALUNO007", area: "DATABASE" },
];

const aluno = {
  nome: "Juliana Camilo de Barros",
  idade: 21,
  genero: "Feminino",
  email: "julianacamilodebarros@gmail.com",
  localizacao: "Recife, Pernambuco",

  contato: {
    github: "github.com/julianacamilo",
    linkedin: "https://www.linkedin.com/in/juliana-camilo-396912258",
  },
  habilidades: [
    "Conhecimentos em React, Next.js, TypeScript",
    "Conhecimentos em Node.js, APIs REST",
  ],
  educacao: {
    curso: "Sistemas de Informação",
    instituicao: "Universidade Maurício de Nassau",
    periodo: "Fevereiro de 2022 - Dezembro de 2025",
  },
  experiencia: [
    {
      empresa: "Avanade Brasil",
      cargo:
        "Sr Associate Intelligent Automation Software Engineering (Março 2025 - Até o momento)",
    },
  ],
};

export default function Admin() {
  const [students, setStudents] = useState(initialStudents);
  const [selectedStudent, setSelectedStudent] = useState<
    null | (typeof initialStudents)[0]
  >(null);
  const [formData, setFormData] = useState({
    frontend: false,
    backend: false,
    database: false,
    university: false,
    github: false,
    platform: false,
    logic: false,
    experience: false,
    english: false,
    education: false,
  });

  const handleViewStudent = (student: (typeof initialStudents)[0]) => {
    setSelectedStudent(student);
  };

  const handleFormChange = (e: {
    target: { name: unknown; checked: unknown };
  }) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name as string]: checked }));
  };

  const handleSubmit = () => {
    const totalCriteria = Object.keys(formData).length;
    const passedCriteria = Object.values(formData).filter(Boolean).length;
    const percentage = (passedCriteria / totalCriteria) * 100;

    const updatedStudents = students.map((student) =>
      selectedStudent && student.ranking === selectedStudent.ranking
        ? { ...student, status: percentage >= 80 ? "APROVADO" : "REPROVADO" }
        : student
    );

    setStudents(updatedStudents);
    alert(percentage >= 80 ? "Aluno aprovado!" : "Aluno reprovado!");

    // Reset formData to initial state
    setFormData({
      frontend: false,
      backend: false,
      database: false,
      university: false,
      github: false,
      platform: false,
      logic: false,
      experience: false,
      english: false,
      education: false,
    });

    setSelectedStudent(null); // Voltar para a tabela
  };

  if (selectedStudent) {
    return (
      <div>
        <Header showAvatar={true} />
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
          <div className="flex flex-row items-start justify-between  bg-gray-100 p-8">
            {/* Informações do Aluno */}
            <div className="w-1/2 bg-white shadow rounded-md p-6">
              <h2 className="text-xl font-bold mb-4">
                Visualize os dados do aluno selecionado
              </h2>
              <div className="grid grid-cols-2 gap-8">
                {/* Informações Pessoais */}
                <div>
                  <h3 className="text-lg font-bold text-[#00008b] mb-2">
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
                  <h3 className="text-lg font-bold text-[#00008b] mb-2">
                    Habilidades
                  </h3>
                  <ul className="list-disc pl-5">
                    {aluno.habilidades.map((habilidade, index) => (
                      <li key={index}>{habilidade}</li>
                    ))}
                  </ul>
                </div>

                {/* Educação */}
                <div>
                  <h3 className="text-lg font-bold text-[#00008b] mb-2">
                    Educação
                  </h3>
                  <p>{aluno.educacao.curso}</p>
                  <p>{aluno.educacao.instituicao}</p>
                  <p>{aluno.educacao.periodo}</p>
                </div>

                {/* Contato */}
                <div>
                  <h3 className="text-lg font-bold text-[#00008b] mb-2">
                    Contato
                  </h3>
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
                  <h3 className="text-lg font-bold text-[#00008b] mb-4">
                    Experiência Profissional
                  </h3>
                  {aluno.experiencia.map((exp, index) => (
                    <div key={index} className="mb-4">
                      <p className="font-medium">{exp.empresa}</p>
                      <p>{exp.cargo}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-1/3 bg-white text-[#00008b] shadow rounded-md p-6 border border-gray-200">
              <h3 className="text-lg font-bold mb-4">Avaliação do Candidato</h3>
              <p className="mb-4 text-gray-700">
                Analise cada critério abaixo e marque apenas os que o candidato
                atende. O candidato precisa atingir pelo menos{" "}
                <span className="font-semibold">80%</span> dos critérios para
                ser aprovado.
              </p>
              <form className="grid grid-cols-1 gap-4">
                {[
                  {
                    key: "frontend",
                    label: "Conhecimento em Frontend (React, Next.js, etc.)",
                  },
                  {
                    key: "backend",
                    label: "Conhecimento em Backend (Node.js, APIs REST, etc.)",
                  },
                  { key: "database", label: "Conhecimento em Banco de Dados" },
                  {
                    key: "university",
                    label: "Ensino Superior em andamento ou concluído",
                  },
                  { key: "github", label: "Portfólio no GitHub" },
                  {
                    key: "platform",
                    label: "Experiência com plataformas de versionamento",
                  },
                  { key: "logic", label: "Raciocínio lógico" },
                  {
                    key: "experience",
                    label: "Experiência profissional prévia",
                  },
                  { key: "english", label: "Inglês intermediário ou avançado" },
                  {
                    key: "education",
                    label: "Cursos complementares relevantes",
                  },
                ].map(({ key, label }) => (
                  <label
                    key={key}
                    className="flex items-center gap-3 p-2 rounded hover:bg-gray-50 transition"
                  >
                    <input
                      type="checkbox"
                      name={key}
                      checked={formData[key as keyof typeof formData]}
                      onChange={handleFormChange}
                      className="accent-[#00008b] w-5 h-5"
                    />
                    <span className="text-base">{label}</span>
                  </label>
                ))}
              </form>
              <div className="mt-4 flex items-center gap-2">
                <span className="text-sm text-gray-600">Progresso:</span>
                <div className="w-full bg-gray-200 rounded h-2">
                  <div
                    className="bg-[#00008b] h-2 rounded"
                    style={{
                      width: `${
                        (Object.values(formData).filter(Boolean).length /
                          Object.keys(formData).length) *
                        100
                      }%`,
                      transition: "width 0.3s",
                    }}
                  />
                </div>
                <span className="text-sm font-semibold ml-2">
                  {Math.round(
                    (Object.values(formData).filter(Boolean).length /
                      Object.keys(formData).length) *
                      100
                  )}
                  %
                </span>
              </div>
              <Button
                onClick={handleSubmit}
                className="mt-6 bg-[#00008b] text-white w-full rounded font-semibold text-lg"
                disabled={Object.values(formData).filter(Boolean).length === 0}
              >
                Avaliar Candidato
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header showAvatar={true} />
      <div className="flex flex-col items-center justify-center h-screen">
        <div className="p-8 flex flex-col items-center">
          <h2 className="text-3xl font-bold mb-8">
            Desempenho dos melhores alunos
          </h2>
          <Table className="shadow rounded-md border w-[800px]">
            <TableHeader className="bg-gray-100">
              <TableRow>
                <TableHead>STATUS</TableHead>
                <TableHead>RANKING</TableHead>
                <TableHead>ALUNO</TableHead>
                <TableHead>ÁREA</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student, index) => (
                <TableRow key={index}>
                  <TableCell>{student.status}</TableCell>
                  <TableCell>{student.ranking}</TableCell>
                  <TableCell>{student.aluno}</TableCell>
                  <TableCell>
                    <div
                      className="flex items-center gap-2 cursor-pointer"
                      onClick={() => handleViewStudent(student)}
                    >
                      {student.area}
                      <Eye />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
