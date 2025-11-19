namespace IntegraAPI.DTOs
{
    // DTOs para Projetos
    public class ProjetoDTO
    {
        public int Id { get; set; }
        public string Titulo { get; set; } = string.Empty;
        public string Descricao { get; set; } = string.Empty;
        public string Especializacao { get; set; } = string.Empty;
        public string Dificuldade { get; set; } = string.Empty;
        public int VagasDisponiveis { get; set; }
        public int VagasOcupadas { get; set; }
        public DateTime DataInicio { get; set; }
        public DateTime DataFim { get; set; }
        public string Status { get; set; } = string.Empty;
        public int PontuacaoRecompensa { get; set; }
        public int? EmpresaId { get; set; }
    }

    public class CreateProjetoDTO
    {
        public string Titulo { get; set; } = string.Empty;
        public string Descricao { get; set; } = string.Empty;
        public string Especializacao { get; set; } = string.Empty;
        public string Dificuldade { get; set; } = "Intermediário";
        public int VagasDisponiveis { get; set; } = 10;
        public DateTime DataInicio { get; set; }
        public DateTime DataFim { get; set; }
        public int PontuacaoRecompensa { get; set; } = 50;
        public int? UniversidadeId { get; set; }
        public int? EmpresaId { get; set; }
    }

    public class InscricaoProjetoDTO
    {
        public int ProjetoId { get; set; }
        public string? Motivacao { get; set; }
        public string? PortfolioUrl { get; set; }
    }

    public class InscricaoProjetoResponseDTO
    {
        public int Id { get; set; }
        public ProjetoDTO Projeto { get; set; } = null!;
        public DateTime DataInscricao { get; set; }
        public string Status { get; set; } = string.Empty;
        public string? Motivacao { get; set; }
    }
}
