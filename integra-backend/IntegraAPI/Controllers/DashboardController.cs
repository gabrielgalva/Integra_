using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using IntegraAPI.Data;
using IntegraAPI.DTOs;

namespace IntegraAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DashboardController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public DashboardController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Dashboard/Aluno/5
        [HttpGet("Aluno/{alunoId}")]
        public async Task<ActionResult<DashboardAlunoDTO>> GetDashboardAluno(int alunoId)
        {
            var aluno = await _context.Alunos
                .Include(a => a.Pontuacao)
                .FirstOrDefaultAsync(a => a.Id == alunoId);

            if (aluno == null)
                return NotFound();

            var cursosEmAndamento = await _context.InscricoesCursos
                .CountAsync(i => i.AlunoId == alunoId && i.Status == "Em Andamento");

            var cursosConcluidos = await _context.InscricoesCursos
                .CountAsync(i => i.AlunoId == alunoId && i.Status == "Concluído");

            var projetosParticipando = await _context.InscricoesProjetos
                .CountAsync(i => i.AlunoId == alunoId && (i.Status == "Aprovado" || i.Status == "Pendente"));

            var candidaturasAtivas = await _context.Candidaturas
                .CountAsync(c => c.AlunoId == alunoId && c.Status != "Recusado");

            var ultimosCursos = await _context.InscricoesCursos
                .Include(i => i.Curso)
                .ThenInclude(c => c.Aulas)
                .Where(i => i.AlunoId == alunoId)
                .OrderByDescending(i => i.DataInscricao)
                .Take(5)
                .Select(i => new InscricaoCursoResponseDTO
                {
                    Id = i.Id,
                    Curso = new CursoDTO
                    {
                        Id = i.Curso.Id,
                        Titulo = i.Curso.Titulo,
                        Descricao = i.Curso.Descricao,
                        Especializacao = i.Curso.Especializacao,
                        Nivel = i.Curso.Nivel,
                        CargaHoraria = i.Curso.CargaHoraria,
                        PontuacaoMaxima = i.Curso.PontuacaoMaxima,
                        ImagemUrl = i.Curso.ImagemUrl,
                        TotalAulas = i.Curso.Aulas.Count
                    },
                    DataInscricao = i.DataInscricao,
                    Status = i.Status,
                    ProgressoPercentual = i.ProgressoPercentual,
                    PontuacaoObtida = i.PontuacaoObtida
                })
                .ToListAsync();

            var ranking = await GetPosicaoRanking(alunoId);

            var dashboard = new DashboardAlunoDTO
            {
                NomeAluno = aluno.Nome,
                PontuacaoTotal = aluno.Pontuacao,
                PosiçãoRanking = ranking,
                CursosEmAndamento = cursosEmAndamento,
                CursosConcluidos = cursosConcluidos,
                ProjetosParticipando = projetosParticipando,
                CandidaturasAtivas = candidaturasAtivas,
                UltimosCursos = ultimosCursos
            };

            return Ok(dashboard);
        }

        // GET: api/Dashboard/Empresa/5
        [HttpGet("Empresa/{empresaId}")]
        public async Task<ActionResult<DashboardEmpresaDTO>> GetDashboardEmpresa(int empresaId)
        {
            var empresa = await _context.Empresas.FindAsync(empresaId);
            if (empresa == null)
                return NotFound();

            var vagasAtivas = await _context.Vagas
                .CountAsync(v => v.EmpresaId == empresaId && v.Status == "Aberta");

            var totalCandidaturas = await _context.Candidaturas
                .Include(c => c.Vaga)
                .CountAsync(c => c.Vaga.EmpresaId == empresaId);

            var candidatosPendentes = await _context.Candidaturas
                .Include(c => c.Vaga)
                .CountAsync(c => c.Vaga.EmpresaId == empresaId && c.Status == "Pendente");

            var vagasRecentes = await _context.Vagas
                .Include(v => v.Candidaturas)
                .Where(v => v.EmpresaId == empresaId)
                .OrderByDescending(v => v.DataCriacao)
                .Take(5)
                .Select(v => new VagaDTO
                {
                    Id = v.Id,
                    Titulo = v.Titulo,
                    Descricao = v.Descricao,
                    Especializacao = v.Especializacao,
                    NivelExperiencia = v.NivelExperiencia,
                    TipoContrato = v.TipoContrato,
                    Modalidade = v.Modalidade,
                    Status = v.Status,
                    DataCriacao = v.DataCriacao,
                    NomeEmpresa = empresa.Nome,
                    TotalCandidaturas = v.Candidaturas.Count
                })
                .ToListAsync();

            var melhoresCandidatos = await _context.Alunos
                .OrderByDescending(a => a.Pontuacao)
                .Take(10)
                .Select(a => new CandidatoResumoDTO
                {
                    AlunoId = a.Id,
                    Nome = a.Nome,
                    Especializacao = a.Especializacao,
                    Pontuacao = a.Pontuacao,
                    LinkedIn = a.LinkedIn,
                    GitHub = a.GitHub
                })
                .ToListAsync();

            var dashboard = new DashboardEmpresaDTO
            {
                NomeEmpresa = empresa.Nome,
                VagasAtivas = vagasAtivas,
                TotalCandidaturas = totalCandidaturas,
                CandidatosPendentes = candidatosPendentes,
                VagasRecentes = vagasRecentes,
                MelhoresCandidatos = melhoresCandidatos
            };

            return Ok(dashboard);
        }

        // GET: api/Dashboard/Universidade/5
        [HttpGet("Universidade/{universidadeId}")]
        public async Task<ActionResult<DashboardUniversidadeDTO>> GetDashboardUniversidade(int universidadeId)
        {
            var universidade = await _context.Universidades.FindAsync(universidadeId);
            if (universidade == null)
                return NotFound();

            var totalAlunos = await _context.Alunos
                .CountAsync(a => a.UniversidadeId == universidadeId);

            var totalCursos = await _context.Cursos
                .CountAsync(c => c.UniversidadeId == universidadeId && c.Ativo);

            var totalProjetos = await _context.Projetos
                .CountAsync(p => p.UniversidadeId == universidadeId);

            // Alunos da universidade que conseguiram emprego
            var alunosComEmprego = await _context.Candidaturas
                .Include(c => c.Aluno)
                .Where(c => c.Aluno.UniversidadeId == universidadeId && c.Status == "Aprovado")
                .Select(c => c.AlunoId)
                .Distinct()
                .CountAsync();

            var taxaEmpregabilidade = totalAlunos > 0 ? (double)alunosComEmprego / totalAlunos * 100 : 0;

            var cursosPopulares = await _context.Cursos
                .Include(c => c.Inscricoes)
                .Include(c => c.Aulas)
                .Where(c => c.UniversidadeId == universidadeId && c.Ativo)
                .OrderByDescending(c => c.Inscricoes.Count)
                .Take(5)
                .Select(c => new CursoDTO
                {
                    Id = c.Id,
                    Titulo = c.Titulo,
                    Descricao = c.Descricao,
                    Especializacao = c.Especializacao,
                    Nivel = c.Nivel,
                    CargaHoraria = c.CargaHoraria,
                    PontuacaoMaxima = c.PontuacaoMaxima,
                    ImagemUrl = c.ImagemUrl,
                    TotalAulas = c.Aulas.Count,
                    AlunosInscritos = c.Inscricoes.Count
                })
                .ToListAsync();

            // Top 10 alunos baseado em cursos inscritos
            var alunosComCursos = await _context.Alunos
                .Include(a => a.InscricoesCursos)
                .Where(a => a.UniversidadeId == universidadeId)
                .ToListAsync();

            var topAlunos = alunosComCursos
                .OrderByDescending(a => a.InscricoesCursos.Count)
                .ThenBy(a => a.Nome)
                .Take(10)
                .Select((a, index) => new AlunoTopRankingDTO
                {
                    Id = a.Id,
                    Nome = a.Nome,
                    Especializacao = a.Especializacao,
                    Pontuacao = a.Pontuacao,
                    Posicao = index + 1,
                    CursosInscritos = a.InscricoesCursos.Count,
                    CursosCompletos = a.InscricoesCursos.Count(i => i.Status == "Concluído")
                })
                .ToList();

            var dashboard = new DashboardUniversidadeDTO
            {
                NomeUniversidade = universidade.Nome,
                TotalAlunos = totalAlunos,
                TotalCursos = totalCursos,
                TotalProjetos = totalProjetos,
                TaxaEmpregabilidade = Math.Round(taxaEmpregabilidade, 1),
                CursosPopulares = cursosPopulares,
                TopAlunos = topAlunos
            };

            return Ok(dashboard);
        }

        // GET: api/Dashboard/Ranking
        [HttpGet("Ranking")]
        public async Task<ActionResult<RankingDTO>> GetRanking([FromQuery] int? alunoId, [FromQuery] string? especializacao)
        {
            var query = _context.Alunos
                .Include(a => a.InscricoesCursos)
                .AsQueryable();

            if (!string.IsNullOrEmpty(especializacao))
                query = query.Where(a => a.Especializacao == especializacao);

            var alunosComDados = await query.ToListAsync();

            var ranking = alunosComDados
                .OrderByDescending(a => a.InscricoesCursos.Count)
                .ThenBy(a => a.Nome)
                .Take(100)
                .Select((a, index) => new AlunoTopRankingDTO
                {
                    Id = a.Id,
                    Nome = a.Nome,
                    Especializacao = a.Especializacao,
                    Pontuacao = a.Pontuacao,
                    Posicao = index + 1,
                    CursosInscritos = a.InscricoesCursos.Count,
                    CursosCompletos = a.InscricoesCursos.Count(i => i.Status == "Concluído")
                })
                .ToList();

            AlunoTopRankingDTO? minhaPosicao = null;
            if (alunoId.HasValue)
            {
                minhaPosicao = ranking.FirstOrDefault(r => r.Id == alunoId.Value);
                if (minhaPosicao == null)
                {
                    var aluno = await _context.Alunos
                        .Include(a => a.InscricoesCursos)
                        .FirstOrDefaultAsync(a => a.Id == alunoId.Value);
                    
                    if (aluno != null)
                    {
                        var todosAlunos = await _context.Alunos
                            .Include(a => a.InscricoesCursos)
                            .ToListAsync();
                        
                        var posicao = todosAlunos
                            .OrderByDescending(a => a.InscricoesCursos.Count)
                            .ThenBy(a => a.Nome)
                            .ToList()
                            .FindIndex(a => a.Id == alunoId.Value) + 1;

                        minhaPosicao = new AlunoTopRankingDTO
                        {
                            Id = aluno.Id,
                            Nome = aluno.Nome,
                            Especializacao = aluno.Especializacao,
                            Pontuacao = aluno.Pontuacao,
                            Posicao = posicao,
                            CursosInscritos = aluno.InscricoesCursos.Count,
                            CursosCompletos = aluno.InscricoesCursos.Count(i => i.Status == "Concluído")
                        };
                    }
                }
            }

            return Ok(new RankingDTO
            {
                Ranking = ranking,
                MinhaPosicao = minhaPosicao
            });
        }

        private async Task<int> GetPosicaoRanking(int alunoId)
        {
            var aluno = await _context.Alunos.FindAsync(alunoId);
            if (aluno == null) return 0;

            var posicao = await _context.Alunos
                .CountAsync(a => a.Pontuacao > aluno.Pontuacao) + 1;

            return posicao;
        }
    }
}
