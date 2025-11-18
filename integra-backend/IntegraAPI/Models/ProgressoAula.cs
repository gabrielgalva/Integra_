using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace IntegraAPI.Models
{
    public class ProgressoAula
    {
        [Key]
        public int Id { get; set; }

        public bool Concluida { get; set; } = false;

        public DateTime? DataConclusao { get; set; }

        public int TempoAssistidoMinutos { get; set; } = 0;

        // Relacionamentos
        [Required]
        public int AlunoId { get; set; }
        [ForeignKey("AlunoId")]
        public Aluno Aluno { get; set; } = null!;

        [Required]
        public int AulaId { get; set; }
        [ForeignKey("AulaId")]
        public Aula Aula { get; set; } = null!;
    }
}
