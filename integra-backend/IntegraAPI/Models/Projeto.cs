using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace IntegraAPI.Models
{
    public class Projeto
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
        public string Dificuldade { get; set; } = "Intermediário";

        public int VagasDisponiveis { get; set; } = 10;

        public int VagasOcupadas { get; set; } = 0;

        public DateTime DataInicio { get; set; }

        public DateTime DataFim { get; set; }

        [MaxLength(50)]
        public string Status { get; set; } = "Aberto"; // "Aberto", "Em Andamento", "Concluído"

        public int PontuacaoRecompensa { get; set; } = 50;

        public DateTime DataCriacao { get; set; } = DateTime.UtcNow;

        // Relacionamentos
        public int? UniversidadeId { get; set; }
        [ForeignKey("UniversidadeId")]
        public Universidade? Universidade { get; set; }

        public int? EmpresaId { get; set; }
        [ForeignKey("EmpresaId")]
        public Empresa? Empresa { get; set; }

        public ICollection<InscricaoProjeto> Inscricoes { get; set; } = new List<InscricaoProjeto>();
    }
}
