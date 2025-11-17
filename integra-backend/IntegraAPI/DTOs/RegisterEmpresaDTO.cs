using System.ComponentModel.DataAnnotations;

namespace IntegraAPI.DTOs
{
    public class RegisterEmpresaDTO
    {
        [Required(ErrorMessage = "Nome da empresa é obrigatório")]
        [MinLength(3, ErrorMessage = "Nome deve ter no mínimo 3 caracteres")]
        public string Nome { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email é obrigatório")]
        [EmailAddress(ErrorMessage = "Email inválido")]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Senha é obrigatória")]
        [MinLength(6, ErrorMessage = "A senha deve ter no mínimo 6 caracteres")]
        public string Password { get; set; } = string.Empty;

        public string? CNPJ { get; set; }
        public string? Descricao { get; set; }
        public string? Website { get; set; }
    }
}
