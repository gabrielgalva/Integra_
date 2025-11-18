using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace IntegraAPI.Models
{
    public class Curso
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Titulo { get; set; } = string.Empty;

        [Required]
        [MaxLength(500)]
        public string Descricao { get; set; } = string.Empty;

        [Required]
        [MaxLength(50)]
        public string Especializacao { get; set; } = string.Empty; // "Frontend", "Backend", "Database"

        [MaxLength(50)]
        public string Nivel { get; set; } = "Iniciante"; // "Iniciante", "Intermediário", "Avançado"

        public int CargaHoraria { get; set; } // em horas

        public int PontuacaoMaxima { get; set; } = 100;

        [MaxLength(500)]
        public string? ImagemUrl { get; set; }

        public bool Ativo { get; set; } = true;

        public DateTime DataCriacao { get; set; } = DateTime.UtcNow;

        // Relacionamentos
        public int? UniversidadeId { get; set; }
        [ForeignKey("UniversidadeId")]
        public Universidade? Universidade { get; set; }

        public ICollection<InscricaoCurso> Inscricoes { get; set; } = new List<InscricaoCurso>();
        public ICollection<Aula> Aulas { get; set; } = new List<Aula>();
    }
}
