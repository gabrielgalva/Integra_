using System.ComponentModel.DataAnnotations;

namespace IntegraAPI.Models
{
    public class Empresa : Usuario
    {
        [MaxLength(18)]
        public string? CNPJ { get; set; }

        [MaxLength(500)]
        public string? Descricao { get; set; }

        [MaxLength(200)]
        public string? Website { get; set; }

        public Empresa()
        {
            TipoUsuario = "empresa";
        }
    }
}
