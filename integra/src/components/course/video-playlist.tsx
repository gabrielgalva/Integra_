"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, Circle, PlayCircle, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Video {
  id: string;
  title: string;
  duration: string;
  description?: string;
  videoUrl: string;
  completed: boolean;
  locked: boolean;
  order: number;
}

interface VideoPlaylistProps {
  videos: Video[];
  currentVideoId: string;
  onVideoSelect: (video: Video) => void;
  courseTitle: string;
  totalProgress: number;
}

const VideoPlaylist: React.FC<VideoPlaylistProps> = ({
  videos,
  currentVideoId,
  onVideoSelect,
  courseTitle,
  totalProgress,
}) => {
  const completedCount = videos.filter((v) => v.completed).length;
  const totalCount = videos.length;

  return (
    <Card className="h-full">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg text-[#00008b]">{courseTitle}</CardTitle>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>
              {completedCount} de {totalCount} aulas
            </span>
            <span>{Math.round(totalProgress)}% concluído</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-[#00008b] h-2 rounded-full transition-all"
              style={{ width: `${totalProgress}%` }}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[600px]">
          <div className="space-y-1 px-4 pb-4">
            {videos.map((video) => (
              <button
                key={video.id}
                onClick={() => !video.locked && onVideoSelect(video)}
                disabled={video.locked}
                className={cn(
                  "w-full text-left p-3 rounded-lg transition-all",
                  "hover:bg-gray-100",
                  currentVideoId === video.id &&
                    "bg-blue-50 border-l-4 border-[#00008b]",
                  video.locked && "opacity-50 cursor-not-allowed"
                )}
              >
                <div className="flex items-start gap-3">
                  {/* Status Icon */}
                  <div className="flex-shrink-0 mt-1">
                    {video.locked ? (
                      <Lock className="w-5 h-5 text-gray-400" />
                    ) : video.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : currentVideoId === video.id ? (
                      <PlayCircle className="w-5 h-5 text-[#00008b]" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-400" />
                    )}
                  </div>

                  {/* Video Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-gray-500">
                        Aula {video.order}
                      </span>
                      <Badge variant="secondary" className="text-xs">
                        {video.duration}
                      </Badge>
                    </div>
                    <h4
                      className={cn(
                        "font-medium text-sm line-clamp-2",
                        currentVideoId === video.id
                          ? "text-[#00008b]"
                          : "text-gray-900"
                      )}
                    >
                      {video.title}
                    </h4>
                    {video.description && (
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                        {video.description}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default VideoPlaylist;
