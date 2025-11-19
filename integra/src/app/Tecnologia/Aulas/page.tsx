"use client";

import { useState, useEffect, Suspense, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/header/header";
import { Button } from "@/components/ui/button";
import { Undo2 } from "lucide-react";
import Link from "next/link";
import { getCursos, inscreverCurso, CursoDTO } from "@/services/cursos";
import Image from "next/image";
import { Card } from "@/components/ui/card";

function AulasContent() {
  const searchParams = useSearchParams();
  const area = searchParams.get("area") || "Frontend";

  const [cursos, setCursos] = useState<CursoDTO[]>([]);
  const [cursoSelecionado, setCursoSelecionado] = useState<CursoDTO | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [inscrevendo, setInscrevendo] = useState(false);
  const [jaInscrito, setJaInscrito] = useState(false);
  const [alunoId, setAlunoId] = useState<number | null>(null);

  const links = [
    { href: "/Tecnologia/Curso", label: "Cursos" },
    { href: "/Tecnologia/Ranking", label: "Ranking" },
    { href: "/Tecnologia/Projetos", label: "Projetos" },
    { href: "/Tecnologia/Vagas", label: "Vagas" },
  ];

  const carregarCursos = useCallback(async () => {
    setLoading(true);
    const dados = await getCursos(area);
    setCursos(dados);
    if (dados.length > 0) {
      setCursoSelecionado(dados[0]);
    }
    setLoading(false);
  }, [area]);

  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (id) setAlunoId(parseInt(id));
  }, []);

  useEffect(() => {
    carregarCursos();
  }, [carregarCursos]);

  useEffect(() => {
    async function verificarInscricaoAtual() {
      if (cursoSelecionado && alunoId) {
        const { verificarInscricao } = await import("@/services/cursos");
        const inscrito = await verificarInscricao(cursoSelecionado.id, alunoId);
        setJaInscrito(!!inscrito);
      } else {
        setJaInscrito(false);
      }
    }
    verificarInscricaoAtual();
  }, [cursoSelecionado, alunoId]);

  async function handleInscrever(cursoId: number) {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Você precisa estar logado para se inscrever");
      return;
    }

    setInscrevendo(true);
    const resultado = await inscreverCurso(cursoId, parseInt(userId));

    if (resultado.mensagem) {
      alert(resultado.mensagem);
    }
    setInscrevendo(false);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header links={links} showAvatar={true} />

      <div className="container mx-auto px-4 py-6">
        <div className="mb-4">
          <Link href="/Tecnologia/Curso">
            <Button className="bg-[#00008b] text-white hover:bg-blue-800">
              <Undo2 className="w-4 h-4 mr-2" />
              Voltar para Cursos
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Carregando cursos de {area}...</p>
          </div>
        ) : cursos.length === 0 ? (
          <div className="text-center py-12">
            <Card className="p-8 max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Nenhum curso disponível
              </h3>
              <p className="text-gray-600 mb-4">
                Ainda não temos cursos de {area} cadastrados.
              </p>
              <p className="text-sm text-gray-500">
                Em breve novos cursos serão adicionados!
              </p>
            </Card>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Lista de Cursos */}
            <div className="lg:col-span-1 space-y-4">
              <h2 className="text-2xl font-bold text-[#00008b] mb-4">
                Cursos de {area}
              </h2>
              {cursos.map((curso) => (
                <Card
                  key={curso.id}
                  className={`p-4 cursor-pointer transition-all ${
                    cursoSelecionado?.id === curso.id
                      ? "border-2 border-[#00008b] bg-blue-50"
                      : "hover:shadow-lg"
                  }`}
                  onClick={() => setCursoSelecionado(curso)}
                >
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {curso.titulo}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>📚 {curso.totalAulas} aulas</span>
                    <span>•</span>
                    <span>⏱️ {curso.cargaHoraria}h</span>
                  </div>
                  <div className="mt-2">
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {curso.nivel}
                    </span>
                  </div>
                </Card>
              ))}
            </div>

            {/* Detalhes do Curso */}
            <div className="lg:col-span-2">
              {cursoSelecionado && (
                <Card className="p-6">
                  {cursoSelecionado.imagemUrl && (
                    <Image
                      src={cursoSelecionado.imagemUrl}
                      alt={cursoSelecionado.titulo}
                      width={800}
                      height={256}
                      className="w-full h-64 object-cover rounded-lg mb-6"
                    />
                  )}

                  <h1 className="text-3xl font-bold text-[#00008b] mb-4">
                    {cursoSelecionado.titulo}
                  </h1>

                  <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">Nível:</span>
                      <span>{cursoSelecionado.nivel}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">Especialização:</span>
                      <span>{cursoSelecionado.especializacao}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">Carga Horária:</span>
                      <span>{cursoSelecionado.cargaHoraria} horas</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">Pontuação:</span>
                      <span>{cursoSelecionado.pontuacaoMaxima} pontos</span>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {cursoSelecionado.descricao}
                  </p>

                  <div className="bg-blue-50 p-4 rounded-lg mb-6">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      O que você vai aprender:
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>
                        ✓ {cursoSelecionado.totalAulas} aulas práticas e
                        teóricas
                      </li>
                      <li>
                        ✓ {cursoSelecionado.cargaHoraria}h de conteúdo de alta
                        qualidade
                      </li>
                      <li>
                        ✓ Ganhe {cursoSelecionado.pontuacaoMaxima} pontos ao
                        concluir
                      </li>
                      <li>✓ Certificado de conclusão</li>
                    </ul>
                  </div>

                  <Button
                    className="w-full bg-[#00008b] text-white hover:bg-blue-800 py-6 text-lg"
                    onClick={() => handleInscrever(cursoSelecionado.id)}
                    disabled={inscrevendo || jaInscrito}
                  >
                    {jaInscrito
                      ? "Inscrito"
                      : inscrevendo
                      ? "Inscrevendo..."
                      : "Inscrever-se no Curso"}
                  </Button>

                  {cursoSelecionado.alunosInscritos !== undefined && (
                    <p className="text-center text-sm text-gray-500 mt-4">
                      {cursoSelecionado.alunosInscritos} alunos já se
                      inscreveram
                    </p>
                  )}
                </Card>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Aulas() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <AulasContent />
    </Suspense>
  );
}
