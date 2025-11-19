using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace IntegraAPI.Models
{
    public class Notificacao
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int UsuarioId { get; set; }
        [ForeignKey("UsuarioId")]
        public Usuario Usuario { get; set; } = null!;

        [Required]
        [MaxLength(50)]
        public string Tipo { get; set; } = string.Empty; // "NovaVaga", "NovaCandidatura", "AvaliacaoPortfolio", "NovoCurso"

        [Required]
        [MaxLength(200)]
        public string Titulo { get; set; } = string.Empty;

        [Required]
        [MaxLength(500)]
        public string Mensagem { get; set; } = string.Empty;

        public bool Lida { get; set; } = false;

        public DateTime DataCriacao { get; set; } = DateTime.UtcNow;

        // Relacionamentos opcionais
        public int? VagaId { get; set; }
        [ForeignKey("VagaId")]
        public Vaga? Vaga { get; set; }

        public int? CandidaturaId { get; set; }
        [ForeignKey("CandidaturaId")]
        public Candidatura? Candidatura { get; set; }

        public int? CursoId { get; set; }
        [ForeignKey("CursoId")]
        public Curso? Curso { get; set; }

        public int? AvaliacaoPortfolioId { get; set; }
        [ForeignKey("AvaliacaoPortfolioId")]
        public AvaliacaoPortfolio? AvaliacaoPortfolio { get; set; }

        public int? ProjetoId { get; set; }
    }
}
