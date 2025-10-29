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
    { href: "/Backend/Curso", label: "Cursos" },
    { href: "/Backend/Ranking", label: "Ranking" },
    { href: "/Backend/Projetos", label: "Projetos" },
  ];

  const [videos, setVideos] = useState<Video[]>([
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
      completed: true,
      locked: false,
      order: 2,
    },
    {
      id: "3",
      title: "Autenticação com JWT",
      duration: "30:45",
      description: "Implementando autenticação segura",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      completed: false,
      locked: false,
      order: 3,
    },
    {
      id: "4",
      title: "Integração com MongoDB",
      duration: "28:30",
      description: "Conectando sua API ao banco de dados",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      completed: false,
      locked: false,
      order: 4,
    },
    {
      id: "5",
      title: "Deploy e Boas Práticas",
      duration: "22:00",
      description: "Colocando sua aplicação em produção",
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
    setVideos((prev) =>
      prev.map((v) =>
        v.id === currentVideo.id ? { ...v, completed: true } : v
      )
    );

    const currentIndex = videos.findIndex((v) => v.id === currentVideo.id);
    if (currentIndex < videos.length - 1) {
      setVideos((prev) =>
        prev.map((v, index) =>
          index === currentIndex + 1 ? { ...v, locked: false } : v
        )
      );

      const nextVideo = videos[currentIndex + 1];
      if (nextVideo) {
        setCurrentVideo({ ...nextVideo, locked: false });
      }
    }
  };

  const handleProgress = (progress: number) => {
    if (progress >= 90 && !currentVideo.completed) {
      handleVideoEnd();
    }
  };

  const courseInfo = {
    instructor: "Prof. Maria Santos - Arquiteta de Software",
    rating: 4.9,
    studentsCount: 892,
    totalDuration: "10h 15min",
    level: "Intermediário" as const,
    description:
      "Aprenda a desenvolver APIs robustas e escaláveis com Node.js e Express. Domine os conceitos fundamentais de backend, autenticação, bancos de dados e deploy de aplicações em produção.",
    resources: [
      {
        id: "1",
        title: "Apostila - Node.js Completo",
        type: "pdf" as const,
        size: "3.2 MB",
        downloadUrl: "#",
      },
      {
        id: "2",
        title: "Projeto Exemplo - API Completa",
        type: "code" as const,
        size: "2.8 MB",
        downloadUrl: "#",
      },
      {
        id: "3",
        title: "Guia de Boas Práticas Backend",
        type: "document" as const,
        size: "1.5 MB",
        downloadUrl: "#",
      },
    ],
    learningGoals: [
      "Criar APIs RESTful profissionais com Node.js e Express",
      "Implementar autenticação e autorização com JWT",
      "Trabalhar com bancos de dados SQL e NoSQL",
      "Aplicar padrões de arquitetura e clean code",
      "Implementar testes automatizados",
      "Fazer deploy de aplicações em ambientes de produção",
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header links={links} showAvatar={true} />

      <div className="container mx-auto px-4 py-6">
        <div className="mb-4">
          <Link href="/Backend/Curso">
            <Button className="bg-[#00008b] text-white hover:bg-blue-800">
              <Undo2 className="w-4 h-4 mr-2" />
              Voltar para Cursos
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <VideoPlayer
              videoUrl={currentVideo.videoUrl}
              title={currentVideo.title}
              description={currentVideo.description}
              onVideoEnd={handleVideoEnd}
              onProgress={handleProgress}
            />
            <CourseInfo {...courseInfo} />
          </div>

          <div className="lg:col-span-1">
            <VideoPlaylist
              videos={videos}
              currentVideoId={currentVideo.id}
              onVideoSelect={handleVideoSelect}
              courseTitle="Curso Completo de Backend"
              totalProgress={totalProgress}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
