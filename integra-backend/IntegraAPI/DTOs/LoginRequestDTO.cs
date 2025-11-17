using System.ComponentModel.DataAnnotations;

namespace IntegraAPI.DTOs
{
    public class LoginRequestDTO
    {
        [Required(ErrorMessage = "Email é obrigatório")]
        [EmailAddress(ErrorMessage = "Email inválido")]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Senha é obrigatória")]
        [MinLength(6, ErrorMessage = "A senha deve ter no mínimo 6 caracteres")]
        public string Senha { get; set; } = string.Empty;

        [Required(ErrorMessage = "Tipo de usuário é obrigatório")]
        public string TipoUsuario { get; set; } = string.Empty; // "aluno", "empresa", "universidade"
    }
}
