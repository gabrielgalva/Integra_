using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace IntegraAPI.Models
{
    public class Vaga
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string Titulo { get; set; } = string.Empty;

        [Required]
        [MaxLength(2000)]
        public string Descricao { get; set; } = string.Empty;

        [MaxLength(50)]
        public string Especializacao { get; set; } = string.Empty; // "Frontend", "Backend", "Database"

        [MaxLength(50)]
        public string NivelExperiencia { get; set; } = "Junior"; // "Estágio", "Junior", "Pleno", "Senior"

        [MaxLength(50)]
        public string TipoContrato { get; set; } = "CLT"; // "CLT", "PJ", "Estágio", "Freelancer"

        [MaxLength(50)]
        public string Modalidade { get; set; } = "Remoto"; // "Remoto", "Presencial", "Híbrido"

        [MaxLength(200)]
        public string? Localizacao { get; set; }

        [Column(TypeName = "decimal(10,2)")]
        public decimal? SalarioMin { get; set; }

        [Column(TypeName = "decimal(10,2)")]
        public decimal? SalarioMax { get; set; }

        [MaxLength(1000)]
        public string? Requisitos { get; set; }

        [MaxLength(1000)]
        public string? Beneficios { get; set; }

        [MaxLength(50)]
        public string Status { get; set; } = "Aberta"; // "Aberta", "Pausada", "Fechada"

        public DateTime DataCriacao { get; set; } = DateTime.UtcNow;

        public DateTime? DataExpiracao { get; set; }

        // Relacionamentos
        [Required]
        public int EmpresaId { get; set; }
        [ForeignKey("EmpresaId")]
        public Empresa Empresa { get; set; } = null!;

        public ICollection<Candidatura> Candidaturas { get; set; } = new List<Candidatura>();
    }
}
