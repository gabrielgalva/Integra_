using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace IntegraAPI.Models
{
    public class Candidatura
    {
        [Key]
        public int Id { get; set; }

        public DateTime DataCandidatura { get; set; } = DateTime.UtcNow;

        [MaxLength(50)]
        public string Status { get; set; } = "Pendente"; // "Pendente", "Em Análise", "Aprovado", "Recusado"

        [MaxLength(2000)]
        public string? CartaApresentacao { get; set; }

        [MaxLength(500)]
        public string? CurriculoUrl { get; set; }

        public DateTime? DataVisualizacao { get; set; }

        public DateTime? DataResposta { get; set; }

        [MaxLength(1000)]
        public string? FeedbackEmpresa { get; set; }

        // Relacionamentos
        [Required]
        public int AlunoId { get; set; }
        [ForeignKey("AlunoId")]
        public Aluno Aluno { get; set; } = null!;

        [Required]
        public int VagaId { get; set; }
        [ForeignKey("VagaId")]
        public Vaga Vaga { get; set; } = null!;
    }
}
