"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/header/header";

import { Button } from "@/components/ui/button";
import { Undo2 } from "lucide-react";
import Link from "next/link";
import VideoPlayer from "@/components/shared/video-player";
import VideoList from "@/components/shared/video-list";
import CourseInfo from "@/components/shared/course-info";

interface Video {
  id: string;
  title: string;
  duration: string;
  description: string;
  videoUrl: string;
  completed: boolean;
  locked: boolean;
  order: number;
}

const videosData = {
  Frontend: [
    {
      id: "1",
      title: "Introdução ao React - Fundamentos",
      duration: "15:30",
      description: "Aprenda os conceitos fundamentais do React",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      completed: true,
      locked: false,
      order: 1,
    },
    {
      id: "2",
      title: "Componentes e Props",
      duration: "22:45",
      description: "Entenda como criar e usar componentes",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      completed: false,
      locked: false,
      order: 2,
    },
  ],
  Backend: [
    {
      id: "1",
      title: "Introdução ao Node.js e Express",
      duration: "18:20",
      description: "Fundamentos do desenvolvimento backend com Node.js",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      completed: true,
      locked: false,
      order: 1,
    },
    {
      id: "2",
      title: "Criando sua primeira API REST",
      duration: "25:15",
      description: "Aprenda a criar endpoints RESTful",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      completed: false,
      locked: false,
      order: 2,
    },
  ],
  Database: [
    {
      id: "1",
      title: "Fundamentos de Banco de Dados",
      duration: "20:15",
      description:
        "Conceitos básicos de bancos de dados relacionais e não-relacionais",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      completed: true,
      locked: false,
      order: 1,
    },
    {
      id: "2",
      title: "SQL Essencial - Consultas Básicas",
      duration: "24:30",
      description: "SELECT, WHERE, JOIN e operações fundamentais",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      completed: false,
      locked: false,
      order: 2,
    },
  ],
};

const courseData = {
  Frontend: {
    title: "Desenvolvimento Frontend Completo",
    level: "Intermediário" as const,
    description:
      "Domine React, Next.js e as tecnologias mais modernas do frontend. Aprenda a criar interfaces responsivas, interativas e performáticas.",
    resources: [
      {
        id: "1",
        title: "Guia Completo React",
        type: "pdf" as const,
        size: "2.8 MB",
        downloadUrl: "#",
      },
    ],
    learningGoals: [
      "Criar componentes React modernos",
      "Implementar roteamento com Next.js",
      "Desenvolver interfaces responsivas",
    ],
  },
  Backend: {
    title: "Desenvolvimento Backend Completo",
    level: "Intermediário" as const,
    description:
      "Aprenda a desenvolver APIs robustas e escaláveis com Node.js e Express. Domine os conceitos fundamentais de backend, autenticação, bancos de dados e deploy.",
    resources: [
      {
        id: "1",
        title: "Apostila - Node.js Completo",
        type: "pdf" as const,
        size: "3.2 MB",
        downloadUrl: "#",
      },
    ],
    learningGoals: [
      "Criar APIs RESTful profissionais",
      "Implementar autenticação com JWT",
      "Trabalhar com bancos de dados",
    ],
  },
  Database: {
    title: "Banco de Dados Completo",
    level: "Intermediário" as const,
    description:
      "Domine bancos de dados relacionais e não-relacionais. Aprenda SQL, modelagem de dados, otimização de queries e as melhores práticas.",
    resources: [
      {
        id: "1",
        title: "Guia Completo SQL",
        type: "pdf" as const,
        size: "4.1 MB",
        downloadUrl: "#",
      },
    ],
    learningGoals: [
      "Modelar bancos de dados eficientes",
      "Dominar SQL e consultas complexas",
      "Otimizar performance de queries",
    ],
  },
};

function AulasContent() {
  const searchParams = useSearchParams();
  const area =
    (searchParams.get("area") as keyof typeof videosData) || "Frontend";

  const [videos, setVideos] = useState<Video[]>(videosData[area] || []);
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
  const course = courseData[area];

  const links = [
    { href: "/Tecnologia/Curso", label: "Cursos" },
    { href: "/Tecnologia/Ranking", label: "Ranking" },
    { href: "/Tecnologia/Projetos", label: "Projetos" },
    { href: "/Tecnologia/Vagas", label: "Vagas" },
  ];

  useEffect(() => {
    setVideos(videosData[area] || []);
    setCurrentVideo(null);
  }, [area]);

  useEffect(() => {
    if (videos.length > 0 && !currentVideo) {
      setCurrentVideo(videos[0]);
    }
  }, [videos, currentVideo]);

  const handleVideoSelect = (video: Video) => {
    if (!video.locked) {
      setCurrentVideo(video);
    }
  };

  const markAsCompleted = (videoId: string) => {
    setVideos((prev) =>
      prev.map((video) =>
        video.id === videoId ? { ...video, completed: true } : video
      )
    );
  };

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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Player de Vídeo */}
          <div className="lg:col-span-2">
            {currentVideo && (
              <VideoPlayer
                video={currentVideo}
                onComplete={() => markAsCompleted(currentVideo.id)}
              />
            )}
          </div>

          {/* Lista de Vídeos */}
          <div>
            <VideoList
              videos={videos}
              currentVideo={currentVideo}
              onVideoSelect={handleVideoSelect}
            />
          </div>
        </div>

        {/* Informações do Curso */}
        <div className="mt-8">
          <CourseInfo course={course} />
        </div>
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
