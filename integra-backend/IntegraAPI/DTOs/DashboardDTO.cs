namespace IntegraAPI.DTOs
{
    // DTOs para Dashboard e Estatísticas
    public class DashboardAlunoDTO
    {
        public string NomeAluno { get; set; } = string.Empty;
        public int PontuacaoTotal { get; set; }
        public int PosiçãoRanking { get; set; }
        public int CursosEmAndamento { get; set; }
        public int CursosConcluidos { get; set; }
        public int ProjetosParticipando { get; set; }
        public int CandidaturasAtivas { get; set; }
        public List<InscricaoCursoResponseDTO> UltimosCursos { get; set; } = new();
    }

    public class DashboardEmpresaDTO
    {
        public string NomeEmpresa { get; set; } = string.Empty;
        public int VagasAtivas { get; set; }
        public int TotalCandidaturas { get; set; }
        public int CandidatosPendentes { get; set; }
        public List<VagaDTO> VagasRecentes { get; set; } = new();
        public List<CandidatoResumoDTO> MelhoresCandidatos { get; set; } = new();
    }

    public class CandidatoResumoDTO
    {
        public int AlunoId { get; set; }
        public string Nome { get; set; } = string.Empty;
        public string? Especializacao { get; set; }
        public int Pontuacao { get; set; }
        public string? LinkedIn { get; set; }
        public string? GitHub { get; set; }
    }

    public class DashboardUniversidadeDTO
    {
        public string NomeUniversidade { get; set; } = string.Empty;
        public int TotalAlunos { get; set; }
        public int TotalCursos { get; set; }
        public int TotalProjetos { get; set; }
        public double TaxaEmpregabilidade { get; set; }
        public List<CursoDTO> CursosPopulares { get; set; } = new();
        public List<AlunoTopRankingDTO> TopAlunos { get; set; } = new();
    }

    public class AlunoTopRankingDTO
    {
        public int Id { get; set; }
        public string Nome { get; set; } = string.Empty;
        public string? Especializacao { get; set; }
        public int Pontuacao { get; set; }
        public int Posicao { get; set; }
        public int CursosInscritos { get; set; }
        public int CursosCompletos { get; set; }
    }

    public class RankingDTO
    {
        public List<AlunoTopRankingDTO> Ranking { get; set; } = new();
        public AlunoTopRankingDTO? MinhaPosicao { get; set; }
    }
}
