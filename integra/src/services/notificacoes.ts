// API Configuration
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// ============= NOTIFICAÇÕES =============

export interface NotificacaoDTO {
  id: number;
  tipo: string; // "NovaVaga", "NovaCandidatura", "AvaliacaoPortfolio", "NovoCurso"
  titulo: string;
  mensagem: string;
  lida: boolean;
  dataCriacao: string;
  vagaId?: number;
  candidaturaId?: number;
  cursoId?: number;
  avaliacaoId?: number;
}

// Obter notificações do usuário
export async function getNotificacoesUsuario(
  usuarioId: number
): Promise<NotificacaoDTO[]> {
  try {
    const response = await fetch(
      `${API_URL}/Notificacoes/Usuario/${usuarioId}`
    );
    if (!response.ok) throw new Error("Erro ao buscar notificações");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar notificações:", error);
    return [];
  }
}

// Obter quantidade de notificações não lidas
export async function getNotificacoesNaoLidas(
  usuarioId: number
): Promise<number> {
  try {
    const response = await fetch(
      `${API_URL}/Notificacoes/NaoLidas/${usuarioId}`
    );
    if (!response.ok) throw new Error("Erro ao buscar notificações");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar notificações não lidas:", error);
    return 0;
  }
}

// Marcar notificação como lida
export async function marcarComoLida(id: number): Promise<boolean> {
  try {
    const response = await fetch(
      `${API_URL}/Notificacoes/${id}/MarcarLida`,
      {
        method: "PUT",
      }
    );
    return response.ok;
  } catch (error) {
    console.error("Erro ao marcar notificação como lida:", error);
    return false;
  }
}

// Marcar todas as notificações como lidas
export async function marcarTodasLidas(usuarioId: number): Promise<boolean> {
  try {
    const response = await fetch(
      `${API_URL}/Notificacoes/MarcarTodasLidas/${usuarioId}`,
      {
        method: "PUT",
      }
    );
    return response.ok;
  } catch (error) {
    console.error("Erro ao marcar todas como lidas:", error);
    return false;
  }
}

// Deletar notificação
export async function deletarNotificacao(id: number): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/Notificacoes/${id}`, {
      method: "DELETE",
    });
    return response.ok;
  } catch (error) {
    console.error("Erro ao deletar notificação:", error);
    return false;
  }
}
