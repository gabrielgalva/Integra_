using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using IntegraAPI.Data;
using IntegraAPI.DTOs;
using IntegraAPI.Models;

namespace IntegraAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProjetosController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ProjetosController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Projetos
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProjetoDTO>>> GetProjetos([FromQuery] string? especializacao, [FromQuery] string? status)
        {
            var query = _context.Projetos.AsQueryable();

            if (!string.IsNullOrEmpty(especializacao))
                query = query.Where(p => p.Especializacao == especializacao);

            if (!string.IsNullOrEmpty(status))
                query = query.Where(p => p.Status == status);

            var projetos = await query
                .Select(p => new ProjetoDTO
                {
                    Id = p.Id,
                    Titulo = p.Titulo,
                    Descricao = p.Descricao,
                    Especializacao = p.Especializacao,
                    Dificuldade = p.Dificuldade,
                    VagasDisponiveis = p.VagasDisponiveis,
                    VagasOcupadas = p.VagasOcupadas,
                    DataInicio = p.DataInicio,
                    DataFim = p.DataFim,
                    Status = p.Status,
                    PontuacaoRecompensa = p.PontuacaoRecompensa
                })
                .ToListAsync();

            return Ok(projetos);
        }

        // GET: api/Projetos/5
        [HttpGet("{id}")]
        public async Task<ActionResult<ProjetoDTO>> GetProjeto(int id)
        {
            var projeto = await _context.Projetos.FindAsync(id);

            if (projeto == null)
                return NotFound();

            return Ok(new ProjetoDTO
            {
                Id = projeto.Id,
                Titulo = projeto.Titulo,
                Descricao = projeto.Descricao,
                Especializacao = projeto.Especializacao,
                Dificuldade = projeto.Dificuldade,
                VagasDisponiveis = projeto.VagasDisponiveis,
                VagasOcupadas = projeto.VagasOcupadas,
                DataInicio = projeto.DataInicio,
                DataFim = projeto.DataFim,
                Status = projeto.Status,
                PontuacaoRecompensa = projeto.PontuacaoRecompensa
            });
        }

        // POST: api/Projetos
        [HttpPost]
        public async Task<ActionResult<ProjetoDTO>> CreateProjeto(CreateProjetoDTO createDto)
        {
            var projeto = new Projeto
            {
                Titulo = createDto.Titulo,
                Descricao = createDto.Descricao,
                Especializacao = createDto.Especializacao,
                Dificuldade = createDto.Dificuldade,
                VagasDisponiveis = createDto.VagasDisponiveis,
                DataInicio = createDto.DataInicio,
                DataFim = createDto.DataFim,
                PontuacaoRecompensa = createDto.PontuacaoRecompensa,
                UniversidadeId = createDto.UniversidadeId,
                EmpresaId = createDto.EmpresaId // Novo: vincula projeto à empresa
            };

            _context.Projetos.Add(projeto);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetProjeto), new { id = projeto.Id }, new ProjetoDTO
            {
                Id = projeto.Id,
                Titulo = projeto.Titulo,
                Descricao = projeto.Descricao,
                Especializacao = projeto.Especializacao,
                Dificuldade = projeto.Dificuldade,
                VagasDisponiveis = projeto.VagasDisponiveis,
                VagasOcupadas = 0,
                DataInicio = projeto.DataInicio,
                DataFim = projeto.DataFim,
                Status = projeto.Status,
                PontuacaoRecompensa = projeto.PontuacaoRecompensa,
                EmpresaId = projeto.EmpresaId // Novo: retorna EmpresaId
            });
        }

        // POST: api/Projetos/Inscrever
        [HttpPost("Inscrever")]
        public async Task<ActionResult> InscreverProjeto([FromBody] InscricaoProjetoDTO inscricaoDto, [FromQuery] int alunoId)
        {
            var aluno = await _context.Alunos.FindAsync(alunoId);
            if (aluno == null)
                return NotFound("Aluno não encontrado");

            var projeto = await _context.Projetos
                .Include(p => p.Universidade)
                .FirstOrDefaultAsync(p => p.Id == inscricaoDto.ProjetoId);
            if (projeto == null)
                return NotFound("Projeto não encontrado");

            if (projeto.VagasOcupadas >= projeto.VagasDisponiveis)
                return BadRequest("Projeto sem vagas disponíveis");

            var inscricaoExistente = await _context.InscricoesProjetos
                .FirstOrDefaultAsync(i => i.AlunoId == alunoId && i.ProjetoId == inscricaoDto.ProjetoId);

            if (inscricaoExistente != null)
                return BadRequest("Aluno já inscrito neste projeto");

            var inscricao = new InscricaoProjeto
            {
                AlunoId = alunoId,
                ProjetoId = inscricaoDto.ProjetoId,
                Motivacao = inscricaoDto.Motivacao,
                PortfolioUrl = inscricaoDto.PortfolioUrl,
                DataInscricao = DateTime.UtcNow // Garante que a data de inscrição é salva
            };

            _context.InscricoesProjetos.Add(inscricao);
            projeto.VagasOcupadas++;

            // Criar notificação para a universidade do projeto
            if (projeto.UniversidadeId.HasValue)
            {
                var notificacaoUniversidade = new Notificacao
                {
                    UsuarioId = projeto.UniversidadeId.Value,
                    Tipo = "NovaInscricaoProjeto",
                    Titulo = "Nova Inscrição em Projeto",
                    Mensagem = $"{aluno.Nome} se inscreveu no projeto {projeto.Titulo}",
                    ProjetoId = projeto.Id
                };
                _context.Notificacoes.Add(notificacaoUniversidade);
            }

            await _context.SaveChangesAsync();

            return Ok(new { mensagem = "Inscrição realizada com sucesso", inscricaoId = inscricao.Id });
        }

        // GET: api/Projetos/VerificarInscricao
        [HttpGet("VerificarInscricao")]
        public async Task<ActionResult<bool>> VerificarInscricao([FromQuery] int projetoId, [FromQuery] int alunoId)
        {
            var inscricao = await _context.InscricoesProjetos
                .FirstOrDefaultAsync(i => i.ProjetoId == projetoId && i.AlunoId == alunoId);
            
            return Ok(inscricao != null);
        }

        // GET: api/Projetos/MeusProjetos
        [HttpGet("MeusProjetos")]
        public async Task<ActionResult<IEnumerable<InscricaoProjetoResponseDTO>>> GetMeusProjetos([FromQuery] int alunoId)
        {
            var inscricoes = await _context.InscricoesProjetos
                .Include(i => i.Projeto)
                .Where(i => i.AlunoId == alunoId)
                .Select(i => new InscricaoProjetoResponseDTO
                {
                    Id = i.Id,
                    Projeto = new ProjetoDTO
                    {
                        Id = i.Projeto.Id,
                        Titulo = i.Projeto.Titulo,
                        Descricao = i.Projeto.Descricao,
                        Especializacao = i.Projeto.Especializacao,
                        Dificuldade = i.Projeto.Dificuldade,
                        VagasDisponiveis = i.Projeto.VagasDisponiveis,
                        VagasOcupadas = i.Projeto.VagasOcupadas,
                        DataInicio = i.Projeto.DataInicio,
                        DataFim = i.Projeto.DataFim,
                        Status = i.Projeto.Status,
                        PontuacaoRecompensa = i.Projeto.PontuacaoRecompensa
                    },
                    DataInscricao = i.DataInscricao,
                    Status = i.Status,
                    Motivacao = i.Motivacao
                })
                .ToListAsync();

            return Ok(inscricoes);
        }
    }
}
