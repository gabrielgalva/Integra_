using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace IntegraAPI.Models
{
    public class InscricaoCurso
    {
        [Key]
        public int Id { get; set; }

        public DateTime DataInscricao { get; set; } = DateTime.UtcNow;

        public DateTime? DataConclusao { get; set; }

        [MaxLength(50)]
        public string Status { get; set; } = "Em Andamento"; // "Em Andamento", "Concluído", "Abandonado"

        public int ProgressoPercentual { get; set; } = 0;

        public int PontuacaoObtida { get; set; } = 0;

        // Relacionamentos
        [Required]
        public int AlunoId { get; set; }
        [ForeignKey("AlunoId")]
        public Aluno Aluno { get; set; } = null!;

        [Required]
        public int CursoId { get; set; }
        [ForeignKey("CursoId")]
        public Curso Curso { get; set; } = null!;
    }
}
