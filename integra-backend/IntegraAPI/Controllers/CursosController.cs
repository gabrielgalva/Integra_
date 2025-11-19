using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using IntegraAPI.Data;
using IntegraAPI.DTOs;
using IntegraAPI.Models;

namespace IntegraAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CursosController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public CursosController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Cursos
        [HttpGet]
        public async Task<ActionResult<IEnumerable<CursoDTO>>> GetCursos([FromQuery] string? especializacao)
        {
            var query = _context.Cursos
                .Where(c => c.Ativo)
                .Include(c => c.Aulas)
                .Include(c => c.Inscricoes)
                .AsQueryable();

            if (!string.IsNullOrEmpty(especializacao))
            {
                query = query.Where(c => c.Especializacao == especializacao);
            }

            var cursos = await query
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

            return Ok(cursos);
        }

        // GET: api/Cursos/5
        [HttpGet("{id}")]
        public async Task<ActionResult<CursoDTO>> GetCurso(int id)
        {
            var curso = await _context.Cursos
                .Include(c => c.Aulas)
                .Include(c => c.Inscricoes)
                .FirstOrDefaultAsync(c => c.Id == id);

            if (curso == null)
                return NotFound();

            var cursoDTO = new CursoDTO
            {
                Id = curso.Id,
                Titulo = curso.Titulo,
                Descricao = curso.Descricao,
                Especializacao = curso.Especializacao,
                Nivel = curso.Nivel,
                CargaHoraria = curso.CargaHoraria,
                PontuacaoMaxima = curso.PontuacaoMaxima,
                ImagemUrl = curso.ImagemUrl,
                TotalAulas = curso.Aulas.Count,
                AlunosInscritos = curso.Inscricoes.Count
            };

            return Ok(cursoDTO);
        }

        // POST: api/Cursos
        [HttpPost]
        public async Task<ActionResult<CursoDTO>> CreateCurso(CreateCursoDTO createDto)
        {
            var curso = new Curso
            {
                Titulo = createDto.Titulo,
                Descricao = createDto.Descricao,
                Especializacao = createDto.Especializacao,
                Nivel = createDto.Nivel,
                CargaHoraria = createDto.CargaHoraria,
                PontuacaoMaxima = createDto.PontuacaoMaxima,
                ImagemUrl = createDto.ImagemUrl,
                UniversidadeId = createDto.UniversidadeId
            };

            _context.Cursos.Add(curso);
            await _context.SaveChangesAsync();

            // Criar notificações para todos os alunos com a mesma especialização
            var alunosInteressados = await _context.Alunos
                .Where(a => a.Especializacao == curso.Especializacao)
                .ToListAsync();

            var universidade = await _context.Universidades.FindAsync(createDto.UniversidadeId);
            var nomeUniversidade = universidade?.Nome ?? "Universidade";

            foreach (var aluno in alunosInteressados)
            {
                var notificacao = new Notificacao
                {
                    UsuarioId = aluno.Id,
                    Tipo = "NovoCurso",
                    Titulo = "Novo Curso Disponível",
                    Mensagem = $"Novo curso '{curso.Titulo}' de {curso.Especializacao} foi criado por {nomeUniversidade}",
                    CursoId = curso.Id
                };
                _context.Notificacoes.Add(notificacao);
            }

            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetCurso), new { id = curso.Id }, new CursoDTO
            {
                Id = curso.Id,
                Titulo = curso.Titulo,
                Descricao = curso.Descricao,
                Especializacao = curso.Especializacao,
                Nivel = curso.Nivel,
                CargaHoraria = curso.CargaHoraria,
                PontuacaoMaxima = curso.PontuacaoMaxima,
                ImagemUrl = curso.ImagemUrl,
                TotalAulas = 0,
                AlunosInscritos = 0
            });
        }

        // POST: api/Cursos/Inscrever
        [HttpPost("Inscrever")]
        public async Task<ActionResult> InscreverCurso([FromBody] InscricaoCursoDTO inscricaoDto, [FromQuery] int alunoId)
        {
            var aluno = await _context.Alunos.FindAsync(alunoId);
            if (aluno == null)
                return NotFound("Aluno não encontrado");

            var curso = await _context.Cursos.FindAsync(inscricaoDto.CursoId);
            if (curso == null)
                return NotFound("Curso não encontrado");

            var inscricaoExistente = await _context.InscricoesCursos
                .FirstOrDefaultAsync(i => i.AlunoId == alunoId && i.CursoId == inscricaoDto.CursoId);

            if (inscricaoExistente != null)
                return BadRequest("Aluno já inscrito neste curso");

            var inscricao = new InscricaoCurso
            {
                AlunoId = alunoId,
                CursoId = inscricaoDto.CursoId,
                DataInscricao = DateTime.UtcNow // Garante que a data de inscrição é salva
            };

            _context.InscricoesCursos.Add(inscricao);
            await _context.SaveChangesAsync();

            return Ok(new { mensagem = "Inscrição realizada com sucesso", inscricaoId = inscricao.Id });
        }

        // GET: api/Cursos/MeusCursos
        [HttpGet("MeusCursos")]
        public async Task<ActionResult<IEnumerable<InscricaoCursoResponseDTO>>> GetMeusCursos([FromQuery] int alunoId)
        {
            var inscricoes = await _context.InscricoesCursos
                .Include(i => i.Curso)
                .ThenInclude(c => c.Aulas)
                .Where(i => i.AlunoId == alunoId)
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

            return Ok(inscricoes);
        }

        // GET: api/Cursos/VerificarInscricao
        [HttpGet("VerificarInscricao")]
        public async Task<ActionResult<bool>> VerificarInscricao([FromQuery] int cursoId, [FromQuery] int alunoId)
        {
            var inscricao = await _context.InscricoesCursos
                .FirstOrDefaultAsync(i => i.CursoId == cursoId && i.AlunoId == alunoId);
            
            return Ok(inscricao != null);
        }
    }
}
