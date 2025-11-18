namespace IntegraAPI.DTOs
{
    // DTOs para Vagas
    public class VagaDTO
    {
        public int Id { get; set; }
        public string Titulo { get; set; } = string.Empty;
        public string Descricao { get; set; } = string.Empty;
        public string Especializacao { get; set; } = string.Empty;
        public string NivelExperiencia { get; set; } = string.Empty;
        public string TipoContrato { get; set; } = string.Empty;
        public string Modalidade { get; set; } = string.Empty;
        public string? Localizacao { get; set; }
        public decimal? SalarioMin { get; set; }
        public decimal? SalarioMax { get; set; }
        public string? Requisitos { get; set; }
        public string? Beneficios { get; set; }
        public string Status { get; set; } = string.Empty;
        public DateTime DataCriacao { get; set; }
        public string NomeEmpresa { get; set; } = string.Empty;
        public int TotalCandidaturas { get; set; }
    }

    public class CreateVagaDTO
    {
        public string Titulo { get; set; } = string.Empty;
        public string Descricao { get; set; } = string.Empty;
        public string Especializacao { get; set; } = string.Empty;
        public string NivelExperiencia { get; set; } = "Junior";
        public string TipoContrato { get; set; } = "CLT";
        public string Modalidade { get; set; } = "Remoto";
        public string? Localizacao { get; set; }
        public decimal? SalarioMin { get; set; }
        public decimal? SalarioMax { get; set; }
        public string? Requisitos { get; set; }
        public string? Beneficios { get; set; }
        public DateTime? DataExpiracao { get; set; }
    }

    public class CandidaturaDTO
    {
        public int VagaId { get; set; }
        public string? CartaApresentacao { get; set; }
        public string? CurriculoUrl { get; set; }
    }

    public class CandidaturaResponseDTO
    {
        public int Id { get; set; }
        public VagaDTO Vaga { get; set; } = null!;
        public DateTime DataCandidatura { get; set; }
        public string Status { get; set; } = string.Empty;
        public string? CartaApresentacao { get; set; }
    }
}
