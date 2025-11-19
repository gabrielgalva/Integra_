namespace IntegraAPI.DTOs
{
    public class AvaliacaoPortfolioDTO
    {
        public int Id { get; set; }
        public int CandidaturaId { get; set; }
        public int UniversidadeId { get; set; }
        public string NomeUniversidade { get; set; } = string.Empty;
        public int Nota { get; set; } // 0-100
        public string? Comentario { get; set; }
        public bool Aprovado { get; set; }
        public DateTime DataAvaliacao { get; set; }
        public string NomeAluno { get; set; } = string.Empty;
        public string TituloVaga { get; set; } = string.Empty;
    }

    public class CreateAvaliacaoPortfolioDTO
    {
        public int CandidaturaId { get; set; }
        public int Nota { get; set; } // 0-100
        public string? Comentario { get; set; }
        public bool Aprovado { get; set; }
    }
}
