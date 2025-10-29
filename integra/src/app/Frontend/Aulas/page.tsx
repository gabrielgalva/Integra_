"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/header/header";
import { Button } from "@/components/ui/button";
import { Undo2 } from "lucide-react";
import Link from "next/link";
import VideoPlayer from "@/components/course/video-player";
import VideoPlaylist, { Video } from "@/components/course/video-playlist";
import CourseInfo from "@/components/course/course-info";

export default function Aulas() {
  const links = [
    { href: "/Frontend/Curso", label: "Cursos" },
    { href: "/Frontend/Ranking", label: "Ranking" },
    { href: "/Frontend/Projetos", label: "Projetos" },
  ];

  // Mock data - substitua por dados reais da API
  const [videos, setVideos] = useState<Video[]>([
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
      completed: true,
      locked: false,
      order: 2,
    },
    {
      id: "3",
      title: "State e Hooks - useState",
      duration: "28:15",
      description: "Gerenciamento de estado com hooks",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      completed: false,
      locked: false,
      order: 3,
    },
    {
      id: "4",
      title: "useEffect e Ciclo de Vida",
      duration: "25:00",
      description: "Side effects e ciclo de vida dos componentes",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      completed: false,
      locked: false,
      order: 4,
    },
    {
      id: "5",
      title: "Context API",
      duration: "20:30",
      description: "Compartilhamento de estado global",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      completed: false,
      locked: true,
      order: 5,
    },
  ]);

  const [currentVideo, setCurrentVideo] = useState<Video>(videos[0]);
  const [totalProgress, setTotalProgress] = useState(0);

  useEffect(() => {
    const completedCount = videos.filter((v) => v.completed).length;
    const progress = (completedCount / videos.length) * 100;
    setTotalProgress(progress);
  }, [videos]);

  const handleVideoSelect = (video: Video) => {
    setCurrentVideo(video);
  };

  const handleVideoEnd = () => {
    // Marcar vídeo atual como completo
    setVideos((prev) =>
      prev.map((v) =>
        v.id === currentVideo.id ? { ...v, completed: true } : v
      )
    );

    // Desbloquear próximo vídeo se existir
    const currentIndex = videos.findIndex((v) => v.id === currentVideo.id);
    if (currentIndex < videos.length - 1) {
      setVideos((prev) =>
        prev.map((v, index) =>
          index === currentIndex + 1 ? { ...v, locked: false } : v
        )
      );

      // Auto-play próximo vídeo
      const nextVideo = videos[currentIndex + 1];
      if (nextVideo) {
        setCurrentVideo({ ...nextVideo, locked: false });
      }
    }
  };

  const handleProgress = (progress: number) => {
    // Atualizar progresso do vídeo atual
    if (progress >= 90 && !currentVideo.completed) {
      handleVideoEnd();
    }
  };

  const courseInfo = {
    instructor: "Prof. João Silva - Especialista React",
    rating: 4.8,
    studentsCount: 1247,
    totalDuration: "8h 30min",
    level: "Intermediário" as const,
    description:
      "Domine o React do básico ao avançado com este curso completo. Aprenda a criar aplicações web modernas, escaláveis e performáticas usando uma das bibliotecas JavaScript mais populares do mercado.",
    resources: [
      {
        id: "1",
        title: "Slides - Introdução ao React",
        type: "pdf" as const,
        size: "2.5 MB",
        downloadUrl: "#",
      },
      {
        id: "2",
        title: "Código-fonte - Exemplos",
        type: "code" as const,
        size: "1.2 MB",
        downloadUrl: "#",
      },
      {
        id: "3",
        title: "Cheatsheet React Hooks",
        type: "document" as const,
        size: "850 KB",
        downloadUrl: "#",
      },
    ],
    learningGoals: [
      "Criar componentes React reutilizáveis e eficientes",
      "Gerenciar estado da aplicação com hooks modernos",
      "Implementar navegação e rotas com React Router",
      "Consumir APIs RESTful e trabalhar com dados assíncronos",
      "Aplicar boas práticas e padrões de desenvolvimento",
      "Otimizar performance de aplicações React",
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header links={links} showAvatar={true} />

      <div className="container mx-auto px-4 py-6">
        {/* Botão Voltar */}
        <div className="mb-4">
          <Link href="/Frontend/Curso">
            <Button className="bg-[#00008b] text-white hover:bg-blue-800">
              <Undo2 className="w-4 h-4 mr-2" />
              Voltar para Cursos
            </Button>
          </Link>
        </div>

        {/* Layout Principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Coluna Esquerda - Player e Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Player de Vídeo */}
            <VideoPlayer
              videoUrl={currentVideo.videoUrl}
              title={currentVideo.title}
              description={currentVideo.description}
              onVideoEnd={handleVideoEnd}
              onProgress={handleProgress}
            />

            {/* Informações do Curso */}
            <CourseInfo {...courseInfo} />
          </div>

          {/* Coluna Direita - Playlist */}
          <div className="lg:col-span-1">
            <VideoPlaylist
              videos={videos}
              currentVideoId={currentVideo.id}
              onVideoSelect={handleVideoSelect}
              courseTitle="Curso Completo de React"
              totalProgress={totalProgress}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
