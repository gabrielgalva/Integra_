import { useState, useEffect, useCallback } from "react";
import { getCursos, CursoDTO } from "@/services/cursos";

interface UseCursosPopularesOptions {
  limit?: number;
  autoRefresh?: boolean;
  refreshInterval?: number;
}

export function useCursosPopulares({
  limit = 5,
  autoRefresh = true,
  refreshInterval = 60000, // 1 minuto
}: UseCursosPopularesOptions = {}) {
  const [cursos, setCursos] = useState<CursoDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCursos = useCallback(async () => {
    try {
      setError(null);
      const data = await getCursos();

      // Ordenar por número de inscrições (maior primeiro)
      const cursosOrdenados = data
        .filter((c) => c.alunosInscritos !== undefined)
        .sort((a, b) => (b.alunosInscritos || 0) - (a.alunosInscritos || 0))
        .slice(0, limit);

      setCursos(cursosOrdenados);
    } catch (err) {
      setError("Erro ao carregar cursos populares");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    loadCursos();

    if (autoRefresh) {
      const interval = setInterval(loadCursos, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [loadCursos, autoRefresh, refreshInterval]);

  return {
    cursos,
    loading,
    error,
    refresh: loadCursos,
  };
}
