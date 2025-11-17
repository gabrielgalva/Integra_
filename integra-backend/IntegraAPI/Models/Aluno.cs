using System.ComponentModel.DataAnnotations;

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

        public Aluno()
        {
            TipoUsuario = "aluno";
        }
    }
}
