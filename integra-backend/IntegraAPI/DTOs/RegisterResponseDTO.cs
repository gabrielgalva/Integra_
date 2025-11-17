namespace IntegraAPI.DTOs
{
    public class RegisterResponseDTO
    {
        public bool Sucesso { get; set; }
        public string Mensagem { get; set; } = string.Empty;
        public int? UsuarioId { get; set; }
    }
}
