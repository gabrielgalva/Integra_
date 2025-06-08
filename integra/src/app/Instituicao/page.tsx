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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

const initialStudents = [
  {
    status: "PENDENTE",
    ranking: "001",
    aluno: "Juliana Camilo de Barros",
    area: "BACKEND",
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
  },
  {
    status: "PENDENTE",
    ranking: "002",
    aluno: "Gabriel Silva",
    area: "FRONTEND",
    idade: 22,
    genero: "Masculino",
    email: "gabriel.silva@example.com",
    localizacao: "São Paulo, SP",
    contato: {
      github: "github.com/gabrielsilva",
      linkedin: "https://www.linkedin.com/in/gabriel-silva-dev",
    },
    habilidades: ["React", "Tailwind", "Design Responsivo"],
    educacao: {
      curso: "Engenharia da Computação",
      instituicao: "USP",
      periodo: "Janeiro de 2021 - Dezembro de 2025",
    },
    experiencia: [
      {
        empresa: "Globant",
        cargo: "Desenvolvedor Frontend (2024 - Atual)",
      },
    ],
  },
  {
    status: "PENDENTE",
    ranking: "002",
    aluno: "João Silva",
    area: "FRONTEND",
    idade: 22,
    genero: "Masculino",
    email: "gabriel.silva@example.com",
    localizacao: "São Paulo, SP",
    contato: {
      github: "github.com/gabrielsilva",
      linkedin: "https://www.linkedin.com/in/gabriel-silva-dev",
    },
    habilidades: ["React", "Tailwind", "Design Responsivo"],
    educacao: {
      curso: "Engenharia da Computação",
      instituicao: "USP",
      periodo: "Janeiro de 2021 - Dezembro de 2025",
    },
    experiencia: [
      {
        empresa: "Globant",
        cargo: "Desenvolvedor Frontend (2024 - Atual)",
      },
    ],
  },
  {
    status: "PENDENTE",
    ranking: "002",
    aluno: "Gabriela Barros",
    area: "FRONTEND",
    idade: 22,
    genero: "Masculino",
    email: "gabriel.silva@example.com",
    localizacao: "São Paulo, SP",
    contato: {
      github: "github.com/gabrielsilva",
      linkedin: "https://www.linkedin.com/in/gabriel-silva-dev",
    },
    habilidades: ["React", "Tailwind", "Design Responsivo"],
    educacao: {
      curso: "Engenharia da Computação",
      instituicao: "USP",
      periodo: "Janeiro de 2021 - Dezembro de 2025",
    },
    experiencia: [
      {
        empresa: "Globant",
        cargo: "Desenvolvedor Frontend (2024 - Atual)",
      },
    ],
  },
];

export default function Instituicao() {
  const [students, setStudents] = useState(initialStudents);
  const [selectedStudent, setSelectedStudent] = useState<
    (typeof initialStudents)[0] | null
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
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const handleViewStudent = (student: (typeof initialStudents)[0]) => {
    setSelectedStudent(student);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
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
    setModalMessage(percentage >= 80 ? "Aluno aprovado!" : "Aluno reprovado!");
    setShowModal(true);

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

    setSelectedStudent(null);
  };

  return (
    <>
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Resultado da Avaliação</DialogTitle>
            <DialogDescription>{modalMessage}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => setShowModal(false)}>Fechar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {selectedStudent ? (
        <div>
          <Header showAvatar={true} />
          <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className="flex flex-row items-start justify-between bg-gray-100 p-8 gap-8">
              <div className="w-1/2 mt-20 ml-20 bg-white shadow rounded-md p-6">
                <h2 className="text-xl font-bold mb-4">
                  Visualize os dados do aluno selecionado
                </h2>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-bold text-[#00008b] mb-2">
                      Informações Pessoais
                    </h3>
                    <p>Nome: {selectedStudent.aluno}</p>
                    <p>Idade: {selectedStudent.idade} anos</p>
                    <p>Gênero: {selectedStudent.genero}</p>
                    <p>Email: {selectedStudent.email}</p>
                    <p>Localização: {selectedStudent.localizacao}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#00008b] mb-2">
                      Habilidades
                    </h3>
                    <ul className="list-disc pl-5">
                      {selectedStudent.habilidades.map((h, index) => (
                        <li key={index}>{h}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#00008b] mb-2">
                      Educação
                    </h3>
                    <p>{selectedStudent.educacao.curso}</p>
                    <p>{selectedStudent.educacao.instituicao}</p>
                    <p>{selectedStudent.educacao.periodo}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#00008b] mb-2">
                      Contato
                    </h3>
                    <p>
                      GitHub:{" "}
                      <a
                        href={`https://${selectedStudent.contato.github}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-black hover:underline"
                      >
                        {selectedStudent.contato.github}
                      </a>
                    </p>
                    <p>
                      LinkedIn:{" "}
                      <a
                        href={selectedStudent.contato.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-black hover:underline"
                      >
                        {selectedStudent.contato.linkedin}
                      </a>
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#00008b] mb-4">
                      Experiência Profissional
                    </h3>
                    {selectedStudent.experiencia.map((exp, index) => (
                      <div key={index} className="mb-4">
                        <p className="font-medium">{exp.empresa}</p>
                        <p>{exp.cargo}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="w-1/3 bg-white text-[#00008b] shadow rounded-md p-6 border border-gray-200">
                <h3 className="text-lg font-bold mb-4">
                  Avaliação do Candidato
                </h3>
                <p className="mb-4 text-gray-700">
                  Marque os critérios que o candidato atende. São necessários{" "}
                  <span className="font-semibold">80%</span> dos critérios para
                  aprovação.
                </p>
                <form className="grid grid-cols-1 gap-4">
                  {Object.entries({
                    frontend: "Conhecimento em Frontend (React, Next.js, etc.)",
                    backend:
                      "Conhecimento em Backend (Node.js, APIs REST, etc.)",
                    database: "Conhecimento em Banco de Dados",
                    university: "Ensino Superior em andamento ou concluído",
                    github: "Portfólio no GitHub",
                    platform: "Experiência com plataformas de versionamento",
                    logic: "Raciocínio lógico",
                    experience: "Experiência profissional prévia",
                    english: "Inglês intermediário ou avançado",
                    education: "Cursos complementares relevantes",
                  }).map(([key, label]) => (
                    <label
                      key={key}
                      className="flex items-center gap-3 p-2 rounded hover:bg-gray-50"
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
                  disabled={
                    Object.values(formData).filter(Boolean).length === 0
                  }
                >
                  Avaliar Candidato
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-screen items-center justify-center bg-gradient-to-b from-white via-blue-50 to-blue-100">
          <Header showAvatar={true} />
          <div className="flex flex-col items-center justify-start py-16 px-4">
            <h2 className="text-4xl font-bold text-[#00008b] tracking-tight mb-10 mt-20 text-center">
              Desempenho dos melhores alunos
            </h2>

            <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
              <Table>
                <TableHeader className="bg-[#00008b] text-white">
                  <TableRow>
                    <TableHead className="text-white text-sm">STATUS</TableHead>
                    <TableHead className="text-white text-sm">
                      RANKING
                    </TableHead>
                    <TableHead className="text-white text-sm">ALUNO</TableHead>
                    <TableHead className="text-white text-sm text-center">
                      ÁREA
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student, index) => (
                    <TableRow
                      key={index}
                      className="hover:bg-blue-50 transition cursor-pointer"
                      onClick={() => handleViewStudent(student)}
                    >
                      <TableCell className="font-medium">
                        {student.status}
                      </TableCell>
                      <TableCell>{student.ranking}</TableCell>
                      <TableCell>{student.aluno}</TableCell>
                      <TableCell className="flex items-center justify-center gap-2 text-[#00008b]">
                        {student.area}
                        <Eye className="w-5 h-5" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
