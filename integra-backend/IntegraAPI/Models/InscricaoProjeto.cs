using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace IntegraAPI.Models
{
    public class InscricaoProjeto
    {
        [Key]
        public int Id { get; set; }

        public DateTime DataInscricao { get; set; } = DateTime.UtcNow;

        [MaxLength(50)]
        public string Status { get; set; } = "Pendente"; // "Pendente", "Aprovado", "Recusado", "Concluído"

        [MaxLength(1000)]
        public string? Motivacao { get; set; }

        [MaxLength(500)]
        public string? PortfolioUrl { get; set; }

        public DateTime? DataAprovacao { get; set; }

        public DateTime? DataConclusao { get; set; }

        public int? NotaFinal { get; set; }

        // Relacionamentos
        [Required]
        public int AlunoId { get; set; }
        [ForeignKey("AlunoId")]
        public Aluno Aluno { get; set; } = null!;

        [Required]
        public int ProjetoId { get; set; }
        [ForeignKey("ProjetoId")]
        public Projeto Projeto { get; set; } = null!;
    }
}
