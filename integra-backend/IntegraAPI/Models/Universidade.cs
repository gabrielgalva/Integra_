using System.ComponentModel.DataAnnotations;

namespace IntegraAPI.Models
{
    public class Universidade : Usuario
    {
        [MaxLength(300)]
        public string? NomeInstituicao { get; set; }

        [MaxLength(500)]
        public string? Endereco { get; set; }

        [MaxLength(20)]
        public string? Telefone { get; set; }

        public Universidade()
        {
            TipoUsuario = "universidade";
        }
    }
}
