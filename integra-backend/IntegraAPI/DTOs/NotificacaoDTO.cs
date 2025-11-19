namespace IntegraAPI.DTOs
{
    public class NotificacaoDTO
    {
        public int Id { get; set; }
        public string Tipo { get; set; } = string.Empty; // "NovaVaga", "NovaCandidatura", "AvaliacaoPortfolio", "NovoCurso"
        public string Titulo { get; set; } = string.Empty;
        public string Mensagem { get; set; } = string.Empty;
        public bool Lida { get; set; }
        public DateTime DataCriacao { get; set; }
        public int? VagaId { get; set; }
        public int? CandidaturaId { get; set; }
        public int? CursoId { get; set; }
        public int? AvaliacaoId { get; set; }
    }

    public class CreateNotificacaoDTO
    {
        public int UsuarioId { get; set; }
        public string Tipo { get; set; } = string.Empty;
        public string Titulo { get; set; } = string.Empty;
        public string Mensagem { get; set; } = string.Empty;
        public int? VagaId { get; set; }
        public int? CandidaturaId { get; set; }
        public int? CursoId { get; set; }
        public int? AvaliacaoId { get; set; }
    }
}
