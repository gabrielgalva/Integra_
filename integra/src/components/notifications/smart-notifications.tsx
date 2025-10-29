"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bell,
  X,
  BellRing,
  Calendar,
  Briefcase,
  MessageSquare,
  Clock,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Notification {
  id: string;
  type: "job" | "deadline" | "feedback" | "course" | "system";
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  priority: "low" | "medium" | "high";
  actionUrl?: string;
  actionText?: string;
}

interface SmartNotificationsProps {
  userId?: string;
  userArea?: string;
}

const SmartNotifications: React.FC<SmartNotificationsProps> = ({
  userArea = "Frontend",
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  // Simular notificações baseadas no perfil do usuário
  const generateNotifications = React.useCallback((): Notification[] => {
    const baseNotifications: Notification[] = [
      {
        id: "1",
        type: "job",
        title: "Nova Vaga Compatível!",
        message: `Desenvolvedor ${userArea} Jr na TechCorp - 95% de compatibilidade com seu perfil`,
        timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 min atrás
        read: false,
        priority: "high",
        actionUrl: "/Company",
        actionText: "Ver Vaga",
      },
      {
        id: "2",
        type: "deadline",
        title: "Prazo de Inscrição",
        message:
          "Último dia para se inscrever no projeto NextGen Work - termina em 4 horas",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2h atrás
        read: false,
        priority: "high",
        actionUrl: `/${userArea}/Projetos`,
        actionText: "Inscrever-se",
      },
      {
        id: "3",
        type: "feedback",
        title: "Avaliação Disponível",
        message:
          "Sua candidatura para Desenvolvedor React foi avaliada pela empresa InnovaSoft",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6h atrás
        read: true,
        priority: "medium",
        actionUrl: "/Feedback",
        actionText: "Ver Feedback",
      },
      {
        id: "4",
        type: "course",
        title: "Novo Curso Recomendado",
        message: `Curso de ${userArea} Avançado agora disponível - baseado nas suas habilidades atuais`,
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12), // 12h atrás
        read: false,
        priority: "medium",
        actionUrl: `/${userArea}/Curso`,
        actionText: "Ver Curso",
      },
      {
        id: "5",
        type: "system",
        title: "Ranking Atualizado",
        message: "Parabéns! Você subiu para a 3ª posição no ranking mensal",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 dia atrás
        read: true,
        priority: "low",
        actionUrl: `/${userArea}/Ranking`,
        actionText: "Ver Ranking",
      },
    ];

    return baseNotifications;
  }, [userArea]);

  useEffect(() => {
    const notifs = generateNotifications();
    setNotifications(notifs);
    setUnreadCount(notifs.filter((n) => !n.read).length);

    // Simular novas notificações periodicamente
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        // 20% de chance a cada intervalo
        const newNotification: Notification = {
          id: Date.now().toString(),
          type: "job",
          title: "Oportunidade Urgente!",
          message: "Nova vaga com prazo de inscrição de apenas 24h",
          timestamp: new Date(),
          read: false,
          priority: "high",
          actionUrl: "/Company",
          actionText: "Ver Vaga",
        };

        setNotifications((prev) => [newNotification, ...prev]);
        setUnreadCount((prev) => prev + 1);
      }
    }, 30000); // A cada 30 segundos

    return () => clearInterval(interval);
  }, [generateNotifications, userArea]);

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })));
    setUnreadCount(0);
  };

  const deleteNotification = (id: string) => {
    const notification = notifications.find((n) => n.id === id);
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
    if (notification && !notification.read) {
      setUnreadCount((prev) => Math.max(0, prev - 1));
    }
  };

  const getNotificationIcon = (type: Notification["type"]) => {
    switch (type) {
      case "job":
        return <Briefcase className="w-4 h-4" />;
      case "deadline":
        return <Clock className="w-4 h-4" />;
      case "feedback":
        return <MessageSquare className="w-4 h-4" />;
      case "course":
        return <Calendar className="w-4 h-4" />;
      default:
        return <Bell className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: Notification["priority"]) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
    }
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}m atrás`;
    if (hours < 24) return `${hours}h atrás`;
    return `${days}d atrás`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="relative p-2">
          {unreadCount > 0 ? (
            <BellRing className="w-6 h-6 text-[#F1F1F1F1]" />
          ) : (
            <Bell className="w-6 h-6 text-gray-600" />
          )}
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 px-1 min-w-[1.2rem] h-5 bg-red-500 text-white text-xs">
              {unreadCount > 99 ? "99+" : unreadCount}
            </Badge>
          )}
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-md max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#00008b]" />
              Notificações
            </DialogTitle>
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={markAllAsRead}
                className="text-[#00008b] hover:text-blue-700"
              >
                Marcar todas como lidas
              </Button>
            )}
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>Nenhuma notificação</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`transition-all hover:shadow-md cursor-pointer ${
                  !notification.read
                    ? "border-l-4 border-l-[#00008b] bg-blue-50"
                    : ""
                }`}
                onClick={() =>
                  !notification.read && markAsRead(notification.id)
                }
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2 rounded-full ${getPriorityColor(
                        notification.priority
                      )}`}
                    >
                      {getNotificationIcon(notification.type)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4
                          className={`font-semibold text-sm ${
                            !notification.read
                              ? "text-[#00008b]"
                              : "text-gray-900"
                          }`}
                        >
                          {notification.title}
                        </h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-1 h-6 w-6 hover:bg-red-100"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(notification.id);
                          }}
                        >
                          <X className="w-3 h-3 text-gray-400 hover:text-red-600" />
                        </Button>
                      </div>

                      <p className="text-gray-600 text-xs mt-1 line-clamp-2">
                        {notification.message}
                      </p>

                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-gray-400">
                          {formatTimestamp(notification.timestamp)}
                        </span>

                        {notification.actionUrl && (
                          <Button
                            size="sm"
                            className="h-6 text-xs bg-[#00008b] hover:bg-blue-700"
                            onClick={(e) => {
                              e.stopPropagation();
                              window.location.href = notification.actionUrl!;
                            }}
                          >
                            {notification.actionText}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SmartNotifications;
