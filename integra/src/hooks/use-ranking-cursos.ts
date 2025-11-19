import { useState, useEffect, useCallback } from "react";
import { getRankingPorCursos, AlunoRankingDTO } from "@/services/dashboard";

interface UseRankingCursosOptions {
  alunoId?: number;
  especializacao?: string;
  autoRefresh?: boolean;
  refreshInterval?: number; // em ms
}

export function useRankingCursos({
  alunoId,
  especializacao,
  autoRefresh = true,
  refreshInterval = 30000, // 30 segundos
}: UseRankingCursosOptions = {}) {
  const [ranking, setRanking] = useState<AlunoRankingDTO[]>([]);
  const [minhaPosicao, setMinhaPosicao] = useState<
    AlunoRankingDTO | undefined
  >();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadRanking = useCallback(async () => {
    try {
      setError(null);
      const data = await getRankingPorCursos(alunoId, especializacao);

      if (data) {
        setRanking(data.ranking);
        setMinhaPosicao(data.minhaPosicao);
      } else {
        setError("Não foi possível carregar o ranking");
      }
    } catch (err) {
      setError("Erro ao carregar ranking");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [alunoId, especializacao]);

  useEffect(() => {
    loadRanking();

    if (autoRefresh) {
      const interval = setInterval(loadRanking, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [loadRanking, autoRefresh, refreshInterval]);

  return {
    ranking,
    minhaPosicao,
    loading,
    error,
    refresh: loadRanking,
  };
}
