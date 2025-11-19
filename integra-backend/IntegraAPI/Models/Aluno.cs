using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace IntegraAPI.Models
{
    public class Aluno : Usuario
    {
        [MaxLength(50)]
        public string? Matricula { get; set; }

        [MaxLength(50)]
        public string? Especializacao { get; set; } // "Frontend", "Backend", "Database"

        [MaxLength(300)]
        public string? LinkedIn { get; set; }

        [MaxLength(300)]
        public string? GitHub { get; set; }

        public int Pontuacao { get; set; } = 0;

        // Relacionamento com Universidade
        public int? UniversidadeId { get; set; }
        
        [ForeignKey("UniversidadeId")]
        public Universidade? Universidade { get; set; }

        // Relacionamentos
        public ICollection<Candidatura> Candidaturas { get; set; } = new List<Candidatura>();
        public ICollection<ProjetoAluno> ProjetoAlunos { get; set; } = new List<ProjetoAluno>();
        public ICollection<CursoAluno> CursoAlunos { get; set; } = new List<CursoAluno>();
        public ICollection<InscricaoCurso> InscricoesCursos { get; set; } = new List<InscricaoCurso>();
        public ICollection<InscricaoProjeto> InscricoesProjetos { get; set; } = new List<InscricaoProjeto>();

        public Aluno()
        {
            TipoUsuario = "aluno";
        }
    }
}
