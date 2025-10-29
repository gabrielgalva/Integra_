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
    { href: "/Database/Curso", label: "Cursos" },
    { href: "/Database/Ranking", label: "Ranking" },
    { href: "/Database/Projetos", label: "Projetos" },
  ];

  const [videos, setVideos] = useState<Video[]>([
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
      completed: true,
      locked: false,
      order: 2,
    },
    {
      id: "3",
      title: "Modelagem de Dados",
      duration: "32:45",
      description: "Aprenda a criar modelos eficientes",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      completed: false,
      locked: false,
      order: 3,
    },
    {
      id: "4",
      title: "NoSQL - MongoDB",
      duration: "27:20",
      description: "Trabalhando com bancos não-relacionais",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      completed: false,
      locked: false,
      order: 4,
    },
    {
      id: "5",
      title: "Otimização e Performance",
      duration: "29:00",
      description: "Índices, queries otimizadas e boas práticas",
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
    instructor: "Prof. Carlos Alberto - DBA Sênior",
    rating: 4.7,
    studentsCount: 756,
    totalDuration: "9h 45min",
    level: "Intermediário" as const,
    description:
      "Domine bancos de dados relacionais e não-relacionais. Aprenda SQL, modelagem de dados, otimização de queries e as melhores práticas para trabalhar com MySQL, PostgreSQL e MongoDB.",
    resources: [
      {
        id: "1",
        title: "Guia Completo SQL",
        type: "pdf" as const,
        size: "4.1 MB",
        downloadUrl: "#",
      },
      {
        id: "2",
        title: "Scripts SQL - Exercícios",
        type: "code" as const,
        size: "1.9 MB",
        downloadUrl: "#",
      },
      {
        id: "3",
        title: "Cheatsheet MongoDB",
        type: "document" as const,
        size: "950 KB",
        downloadUrl: "#",
      },
    ],
    learningGoals: [
      "Dominar SQL e operações avançadas em bancos relacionais",
      "Criar modelos de dados eficientes e normalizados",
      "Trabalhar com MongoDB e bancos NoSQL",
      "Otimizar performance com índices e queries eficientes",
      "Implementar segurança e backup de dados",
      "Administrar e monitorar bancos de dados em produção",
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header links={links} showAvatar={true} />

      <div className="container mx-auto px-4 py-6">
        <div className="mb-4">
          <Link href="/Database/Curso">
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
              courseTitle="Curso Completo de Database"
              totalProgress={totalProgress}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
