"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bell,
  X,
  BellRing,
  Briefcase,
  MessageSquare,
  Clock,
  BookOpen,
  Award,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  NotificacaoDTO,
  getNotificacoesUsuario,
  marcarComoLida,
  marcarTodasLidas,
  deletarNotificacao,
  getNotificacoesNaoLidas,
} from "@/services/notificacoes";

interface SmartNotificationsProps {
  usuarioId: number;
  userArea?: string;
}

const SmartNotifications: React.FC<SmartNotificationsProps> = ({
  usuarioId,
}) => {
  const [notifications, setNotifications] = useState<NotificacaoDTO[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Carregar notificações
  const loadNotifications = async () => {
    setLoading(true);
    try {
      const notifs = await getNotificacoesUsuario(usuarioId);
      setNotifications(notifs);
      const count = await getNotificacoesNaoLidas(usuarioId);
      setUnreadCount(count);
    } catch (error) {
      console.error("Erro ao carregar notificações:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (usuarioId) {
      loadNotifications();

      // Atualizar notificações a cada 30 segundos
      const interval = setInterval(() => {
        loadNotifications();
      }, 30000);

      return () => clearInterval(interval);
    }
  }, [usuarioId]);

  const handleMarkAsRead = async (id: number) => {
    const success = await marcarComoLida(id);
    if (success) {
      setNotifications((prev) =>
        prev.map((notif) =>
          notif.id === id ? { ...notif, lida: true } : notif
        )
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    }
  };

  const handleMarkAllAsRead = async () => {
    const success = await marcarTodasLidas(usuarioId);
    if (success) {
      setNotifications((prev) =>
        prev.map((notif) => ({ ...notif, lida: true }))
      );
      setUnreadCount(0);
    }
  };

  const handleDelete = async (id: number) => {
    const notification = notifications.find((n) => n.id === id);
    const success = await deletarNotificacao(id);
    if (success) {
      setNotifications((prev) => prev.filter((notif) => notif.id !== id));
      if (notification && !notification.lida) {
        setUnreadCount((prev) => Math.max(0, prev - 1));
      }
    }
  };

  const getNotificationIcon = (tipo: string) => {
    switch (tipo) {
      case "NovaVaga":
        return <Briefcase className="w-4 h-4" />;
      case "NovaCandidatura":
        return <MessageSquare className="w-4 h-4" />;
      case "NovoCurso":
        return <BookOpen className="w-4 h-4" />;
      case "AvaliacaoPortfolio":
        return <Award className="w-4 h-4" />;
      default:
        return <Bell className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (tipo: string) => {
    switch (tipo) {
      case "NovaVaga":
      case "AvaliacaoPortfolio":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "NovaCandidatura":
        return "bg-green-100 text-green-800 border-green-200";
      case "NovoCurso":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}m atrás`;
    if (hours < 24) return `${hours}h atrás`;
    if (days < 7) return `${days}d atrás`;
    return date.toLocaleDateString("pt-BR");
  };

  const getActionUrl = (notif: NotificacaoDTO) => {
    if (notif.vagaId) return `/Jobs?vagaId=${notif.vagaId}`;
    if (notif.cursoId) return `/University?cursoId=${notif.cursoId}`;
    if (notif.candidaturaId) return `/Jobs/candidaturas`;
    if (notif.avaliacaoId) return `/University/avaliacoes`;
    return null;
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="relative p-2">
          {unreadCount > 0 ? (
            <BellRing className="w-6 h-6 text-[#00008b]" />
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
                onClick={handleMarkAllAsRead}
                className="text-[#00008b] hover:text-blue-700"
              >
                Marcar todas como lidas
              </Button>
            )}
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {loading ? (
            <div className="text-center py-8 text-gray-500">
              <Clock className="w-8 h-8 mx-auto mb-2 opacity-50 animate-spin" />
              <p>Carregando...</p>
            </div>
          ) : notifications.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>Nenhuma notificação</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`transition-all hover:shadow-md cursor-pointer ${
                  !notification.lida
                    ? "border-l-4 border-l-[#00008b] bg-blue-50"
                    : ""
                }`}
                onClick={() =>
                  !notification.lida && handleMarkAsRead(notification.id)
                }
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2 rounded-full ${getPriorityColor(
                        notification.tipo
                      )}`}
                    >
                      {getNotificationIcon(notification.tipo)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4
                          className={`font-semibold text-sm ${
                            !notification.lida
                              ? "text-[#00008b]"
                              : "text-gray-900"
                          }`}
                        >
                          {notification.titulo}
                        </h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-1 h-6 w-6 hover:bg-red-100"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(notification.id);
                          }}
                        >
                          <X className="w-3 h-3 text-gray-400 hover:text-red-600" />
                        </Button>
                      </div>

                      <p className="text-gray-600 text-xs mt-1 line-clamp-2">
                        {notification.mensagem}
                      </p>

                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-gray-400">
                          {formatTimestamp(notification.dataCriacao)}
                        </span>

                        {getActionUrl(notification) && (
                          <Button
                            size="sm"
                            className="h-6 text-xs bg-[#00008b] hover:bg-blue-700"
                            onClick={(e) => {
                              e.stopPropagation();
                              const url = getActionUrl(notification);
                              if (url) window.location.href = url;
                            }}
                          >
                            Ver detalhes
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
