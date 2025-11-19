using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace IntegraAPI.Models
{
    public class AvaliacaoPortfolio
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int CandidaturaId { get; set; }
        [ForeignKey("CandidaturaId")]
        public Candidatura Candidatura { get; set; } = null!;

        [Required]
        public int UniversidadeId { get; set; }
        [ForeignKey("UniversidadeId")]
        public Universidade Universidade { get; set; } = null!;

        [Required]
        [Range(0, 100)]
        public int Nota { get; set; }

        [MaxLength(1000)]
        public string? Comentario { get; set; }

        public bool Aprovado { get; set; }

        public DateTime DataAvaliacao { get; set; } = DateTime.UtcNow;
    }
}
