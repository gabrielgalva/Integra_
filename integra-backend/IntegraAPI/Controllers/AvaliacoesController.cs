using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using IntegraAPI.Data;
using IntegraAPI.DTOs;
using IntegraAPI.Models;

namespace IntegraAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AvaliacoesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public AvaliacoesController(ApplicationDbContext context)
        {
            _context = context;
        }

        // POST: api/Avaliacoes
        [HttpPost]
        public async Task<ActionResult<AvaliacaoPortfolioDTO>> CriarAvaliacao(CreateAvaliacaoPortfolioDTO dto)
        {
            var candidatura = await _context.Candidaturas
                .Include(c => c.Aluno)
                .Include(c => c.Vaga)
                .FirstOrDefaultAsync(c => c.Id == dto.CandidaturaId);

            if (candidatura == null)
                return NotFound("Candidatura não encontrada");

            // Verifica se já existe avaliação
            var avaliacaoExistente = await _context.AvaliacoesPortfolio
                .FirstOrDefaultAsync(a => a.CandidaturaId == dto.CandidaturaId);

            if (avaliacaoExistente != null)
                return BadRequest("Candidatura já foi avaliada");

            var avaliacao = new AvaliacaoPortfolio
            {
                CandidaturaId = dto.CandidaturaId,
                UniversidadeId = candidatura.Aluno.UniversidadeId ?? 0,
                Nota = dto.Nota,
                Comentario = dto.Comentario,
                Aprovado = dto.Aprovado,
                DataAvaliacao = DateTime.UtcNow
            };

            _context.AvaliacoesPortfolio.Add(avaliacao);

            // Criar notificação para a empresa
            var notificacaoEmpresa = new Notificacao
            {
                UsuarioId = candidatura.Vaga.EmpresaId,
                Tipo = "AvaliacaoPortfolio",
                Titulo = "Portfolio Avaliado",
                Mensagem = $"O portfolio de {candidatura.Aluno.Nome} foi avaliado e {(dto.Aprovado ? "aprovado" : "não aprovado")}",
                CandidaturaId = candidatura.Id,
                AvaliacaoPortfolioId = avaliacao.Id
            };
            _context.Notificacoes.Add(notificacaoEmpresa);

            await _context.SaveChangesAsync();

            var universidade = await _context.Universidades.FindAsync(avaliacao.UniversidadeId);

            return CreatedAtAction(nameof(GetAvaliacaoPorCandidatura), new { candidaturaId = avaliacao.CandidaturaId }, new AvaliacaoPortfolioDTO
            {
                Id = avaliacao.Id,
                CandidaturaId = avaliacao.CandidaturaId,
                UniversidadeId = avaliacao.UniversidadeId,
                NomeUniversidade = universidade?.Nome ?? "",
                Nota = avaliacao.Nota,
                Comentario = avaliacao.Comentario,
                Aprovado = avaliacao.Aprovado,
                DataAvaliacao = avaliacao.DataAvaliacao,
                NomeAluno = candidatura.Aluno.Nome,
                TituloVaga = candidatura.Vaga.Titulo
            });
        }

        // GET: api/Avaliacoes/Candidatura/{candidaturaId}
        [HttpGet("Candidatura/{candidaturaId}")]
        public async Task<ActionResult<AvaliacaoPortfolioDTO>> GetAvaliacaoPorCandidatura(int candidaturaId)
        {
            var avaliacao = await _context.AvaliacoesPortfolio
                .Include(a => a.Candidatura)
                    .ThenInclude(c => c.Aluno)
                .Include(a => a.Candidatura)
                    .ThenInclude(c => c.Vaga)
                .Include(a => a.Universidade)
                .FirstOrDefaultAsync(a => a.CandidaturaId == candidaturaId);

            if (avaliacao == null)
                return NotFound();

            return Ok(new AvaliacaoPortfolioDTO
            {
                Id = avaliacao.Id,
                CandidaturaId = avaliacao.CandidaturaId,
                UniversidadeId = avaliacao.UniversidadeId,
                NomeUniversidade = avaliacao.Universidade.Nome,
                Nota = avaliacao.Nota,
                Comentario = avaliacao.Comentario,
                Aprovado = avaliacao.Aprovado,
                DataAvaliacao = avaliacao.DataAvaliacao,
                NomeAluno = avaliacao.Candidatura.Aluno.Nome,
                TituloVaga = avaliacao.Candidatura.Vaga.Titulo
            });
        }

        // GET: api/Avaliacoes/Universidade/{universidadeId}/PendentesAvaliacao
        [HttpGet("Universidade/{universidadeId}/PendentesAvaliacao")]
        public async Task<ActionResult<IEnumerable<object>>> GetCandidaturasPendentesAvaliacao(int universidadeId)
        {
            var candidaturasPendentes = await _context.Candidaturas
                .Include(c => c.Aluno)
                .Include(c => c.Vaga)
                    .ThenInclude(v => v.Empresa)
                .Where(c => c.Aluno.UniversidadeId == universidadeId)
                .Where(c => !_context.AvaliacoesPortfolio.Any(a => a.CandidaturaId == c.Id))
                .OrderByDescending(c => c.DataCandidatura)
                .Select(c => new
                {
                    CandidaturaId = c.Id,
                    AlunoId = c.AlunoId,
                    NomeAluno = c.Aluno.Nome,
                    EspecializacaoAluno = c.Aluno.Especializacao,
                    VagaId = c.VagaId,
                    TituloVaga = c.Vaga.Titulo,
                    NomeEmpresa = c.Vaga.Empresa.Nome,
                    DataCandidatura = c.DataCandidatura,
                    Status = c.Status,
                    CartaApresentacao = c.CartaApresentacao,
                    CurriculoUrl = c.CurriculoUrl
                })
                .ToListAsync();

            return Ok(candidaturasPendentes);
        }

        // GET: api/Avaliacoes/Universidade/{universidadeId}/InscritosProjetos
        [HttpGet("Universidade/{universidadeId}/InscritosProjetos")]
        public async Task<ActionResult<IEnumerable<object>>> GetInscritosProjetos(int universidadeId)
        {
            var inscritos = await _context.InscricoesProjetos
                .Include(pa => pa.Aluno)
                .Include(pa => pa.Projeto)
                .Where(pa => pa.Aluno.UniversidadeId == universidadeId)
                .Select(pa => new
                {
                    InscricaoId = pa.Id,
                    AlunoId = pa.AlunoId,
                    NomeAluno = pa.Aluno.Nome,
                    EspecializacaoAluno = pa.Aluno.Especializacao,
                    ProjetoId = pa.ProjetoId,
                    NomeProjeto = pa.Projeto.Titulo,
                    DataInscricao = pa.DataInscricao
                })
                .ToListAsync();

            return Ok(inscritos);
        }

        // GET: api/Avaliacoes/Universidade/{universidadeId}/InscritosCursos
        [HttpGet("Universidade/{universidadeId}/InscritosCursos")]
        public async Task<ActionResult<IEnumerable<object>>> GetInscritosCursos(int universidadeId)
        {
            var inscritos = await _context.InscricoesCursos
                .Include(ca => ca.Aluno)
                .Include(ca => ca.Curso)
                .Where(ca => ca.Aluno.UniversidadeId == universidadeId)
                .Select(ca => new
                {
                    InscricaoId = ca.Id,
                    AlunoId = ca.AlunoId,
                    NomeAluno = ca.Aluno.Nome,
                    EspecializacaoAluno = ca.Aluno.Especializacao,
                    CursoId = ca.CursoId,
                    NomeCurso = ca.Curso.Titulo,
                    DataInscricao = ca.DataInscricao
                })
                .ToListAsync();

            return Ok(inscritos);
        }
    }
}
