"use client";

import React from "react";
import { Play, Check, Lock } from "lucide-react";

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

interface VideoListProps {
  videos: Video[];
  currentVideo: Video | null;
  onVideoSelect: (video: Video) => void;
}

const VideoList: React.FC<VideoListProps> = ({
  videos,
  currentVideo,
  onVideoSelect,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg">
      <div className="p-4 border-b">
        <h3 className="text-lg font-semibold text-gray-900">Lista de Aulas</h3>
        <p className="text-sm text-gray-600">
          {videos.length} aulas disponíveis
        </p>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {videos.map((video) => (
          <div
            key={video.id}
            onClick={() => !video.locked && onVideoSelect(video)}
            className={`p-4 border-b cursor-pointer transition-all duration-200 ${
              video.locked
                ? "bg-gray-50 cursor-not-allowed opacity-60"
                : "hover:bg-blue-50"
            } ${
              currentVideo?.id === video.id
                ? "bg-blue-100 border-blue-300"
                : "border-gray-200"
            }`}
          >
            <div className="flex items-start gap-3">
              {/* Ícone de status */}
              <div className="flex-shrink-0 mt-1">
                {video.locked ? (
                  <Lock className="w-4 h-4 text-gray-400" />
                ) : video.completed ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Play className="w-4 h-4 text-blue-500" />
                )}
              </div>

              {/* Conteúdo do vídeo */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-500">
                    Aula {video.order}
                  </span>
                  <span className="text-sm text-gray-500">
                    {video.duration}
                  </span>
                </div>

                <h4
                  className={`font-medium text-sm mb-1 ${
                    video.locked
                      ? "text-gray-400"
                      : currentVideo?.id === video.id
                      ? "text-blue-700"
                      : "text-gray-900"
                  }`}
                >
                  {video.title}
                </h4>

                <p
                  className={`text-xs ${
                    video.locked ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  {video.description}
                </p>

                {/* Indicadores de status */}
                <div className="flex items-center gap-2 mt-2">
                  {video.completed && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                      Concluído
                    </span>
                  )}
                  {video.locked && (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      Bloqueado
                    </span>
                  )}
                  {currentVideo?.id === video.id && (
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                      Reproduzindo
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progresso do curso */}
      <div className="p-4 bg-gray-50">
        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
          <span>Progresso do curso</span>
          <span>
            {videos.filter((v) => v.completed).length}/{videos.length} aulas
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{
              width: `${
                (videos.filter((v) => v.completed).length / videos.length) * 100
              }%`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default VideoList;
