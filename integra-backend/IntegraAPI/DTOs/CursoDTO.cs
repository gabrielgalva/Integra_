namespace IntegraAPI.DTOs
{
    // DTOs para Cursos
    public class CursoDTO
    {
        public int Id { get; set; }
        public string Titulo { get; set; } = string.Empty;
        public string Descricao { get; set; } = string.Empty;
        public string Especializacao { get; set; } = string.Empty;
        public string Nivel { get; set; } = string.Empty;
        public int CargaHoraria { get; set; }
        public int PontuacaoMaxima { get; set; }
        public string? ImagemUrl { get; set; }
        public int TotalAulas { get; set; }
        public int? AlunosInscritos { get; set; }
    }

    public class CreateCursoDTO
    {
        public string Titulo { get; set; } = string.Empty;
        public string Descricao { get; set; } = string.Empty;
        public string Especializacao { get; set; } = string.Empty;
        public string Nivel { get; set; } = "Iniciante";
        public int CargaHoraria { get; set; }
        public int PontuacaoMaxima { get; set; } = 100;
        public string? ImagemUrl { get; set; }
        public int? UniversidadeId { get; set; }
    }

    public class InscricaoCursoDTO
    {
        public int CursoId { get; set; }
    }

    public class InscricaoCursoResponseDTO
    {
        public int Id { get; set; }
        public CursoDTO Curso { get; set; } = null!;
        public DateTime DataInscricao { get; set; }
        public string Status { get; set; } = string.Empty;
        public int ProgressoPercentual { get; set; }
        public int PontuacaoObtida { get; set; }
    }
}
