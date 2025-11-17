using System.ComponentModel.DataAnnotations;

namespace IntegraAPI.DTOs
{
    public class RegisterAlunoDTO
    {
        [Required(ErrorMessage = "Nome é obrigatório")]
        [MinLength(3, ErrorMessage = "Nome deve ter no mínimo 3 caracteres")]
        public string Nome { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email é obrigatório")]
        [EmailAddress(ErrorMessage = "Email inválido")]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Senha é obrigatória")]
        [MinLength(6, ErrorMessage = "A senha deve ter no mínimo 6 caracteres")]
        public string Password { get; set; } = string.Empty;

        public string? Matricula { get; set; }
        public string? Especializacao { get; set; } // "Frontend", "Backend", "Database"
        public string? LinkedIn { get; set; }
        public string? GitHub { get; set; }
    }
}
