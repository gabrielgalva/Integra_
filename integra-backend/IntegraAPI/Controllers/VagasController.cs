using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using IntegraAPI.Data;
using IntegraAPI.DTOs;
using IntegraAPI.Models;

namespace IntegraAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class VagasController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public VagasController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Vagas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<VagaDTO>>> GetVagas(
            [FromQuery] string? especializacao,
            [FromQuery] string? modalidade,
            [FromQuery] string? nivelExperiencia)
        {
            var query = _context.Vagas
                .Include(v => v.Empresa)
                .Include(v => v.Candidaturas)
                .Where(v => v.Status == "Aberta")
                .AsQueryable();

            if (!string.IsNullOrEmpty(especializacao))
                query = query.Where(v => v.Especializacao == especializacao);

            if (!string.IsNullOrEmpty(modalidade))
                query = query.Where(v => v.Modalidade == modalidade);

            if (!string.IsNullOrEmpty(nivelExperiencia))
                query = query.Where(v => v.NivelExperiencia == nivelExperiencia);

            var vagas = await query
                .Select(v => new VagaDTO
                {
                    Id = v.Id,
                    Titulo = v.Titulo,
                    Descricao = v.Descricao,
                    Especializacao = v.Especializacao,
                    NivelExperiencia = v.NivelExperiencia,
                    TipoContrato = v.TipoContrato,
                    Modalidade = v.Modalidade,
                    Localizacao = v.Localizacao,
                    SalarioMin = v.SalarioMin,
                    SalarioMax = v.SalarioMax,
                    Requisitos = v.Requisitos,
                    Beneficios = v.Beneficios,
                    Status = v.Status,
                    DataCriacao = v.DataCriacao,
                    NomeEmpresa = v.Empresa.Nome,
                    TotalCandidaturas = v.Candidaturas.Count
                })
                .ToListAsync();

            return Ok(vagas);
        }

        // GET: api/Vagas/5
        [HttpGet("{id}")]
        public async Task<ActionResult<VagaDTO>> GetVaga(int id)
        {
            var vaga = await _context.Vagas
                .Include(v => v.Empresa)
                .Include(v => v.Candidaturas)
                .FirstOrDefaultAsync(v => v.Id == id);

            if (vaga == null)
                return NotFound();

            return Ok(new VagaDTO
            {
                Id = vaga.Id,
                Titulo = vaga.Titulo,
                Descricao = vaga.Descricao,
                Especializacao = vaga.Especializacao,
                NivelExperiencia = vaga.NivelExperiencia,
                TipoContrato = vaga.TipoContrato,
                Modalidade = vaga.Modalidade,
                Localizacao = vaga.Localizacao,
                SalarioMin = vaga.SalarioMin,
                SalarioMax = vaga.SalarioMax,
                Requisitos = vaga.Requisitos,
                Beneficios = vaga.Beneficios,
                Status = vaga.Status,
                DataCriacao = vaga.DataCriacao,
                NomeEmpresa = vaga.Empresa.Nome,
                TotalCandidaturas = vaga.Candidaturas.Count
            });
        }

        // POST: api/Vagas
        [HttpPost]
        public async Task<ActionResult<VagaDTO>> CreateVaga([FromBody] CreateVagaDTO createDto, [FromQuery] int empresaId)
        {
            var empresa = await _context.Empresas.FindAsync(empresaId);
            if (empresa == null)
                return NotFound("Empresa não encontrada");

            var vaga = new Vaga
            {
                Titulo = createDto.Titulo,
                Descricao = createDto.Descricao,
                Especializacao = createDto.Especializacao,
                NivelExperiencia = createDto.NivelExperiencia,
                TipoContrato = createDto.TipoContrato,
                Modalidade = createDto.Modalidade,
                Localizacao = createDto.Localizacao,
                SalarioMin = createDto.SalarioMin,
                SalarioMax = createDto.SalarioMax,
                Requisitos = createDto.Requisitos,
                Beneficios = createDto.Beneficios,
                DataExpiracao = createDto.DataExpiracao,
                EmpresaId = empresaId
            };

            _context.Vagas.Add(vaga);
            await _context.SaveChangesAsync();

            // Criar notificações para todos os alunos com a mesma especialização
            var alunosInteressados = await _context.Alunos
                .Where(a => a.Especializacao == vaga.Especializacao)
                .ToListAsync();

            foreach (var aluno in alunosInteressados)
            {
                var notificacao = new Notificacao
                {
                    UsuarioId = aluno.Id,
                    Tipo = "NovaVaga",
                    Titulo = "Nova Vaga Disponível",
                    Mensagem = $"Nova vaga de {vaga.Titulo} ({vaga.Especializacao}) foi publicada por {empresa.Nome}",
                    VagaId = vaga.Id
                };
                _context.Notificacoes.Add(notificacao);
            }

            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetVaga), new { id = vaga.Id }, new VagaDTO
            {
                Id = vaga.Id,
                Titulo = vaga.Titulo,
                Descricao = vaga.Descricao,
                Especializacao = vaga.Especializacao,
                NivelExperiencia = vaga.NivelExperiencia,
                TipoContrato = vaga.TipoContrato,
                Modalidade = vaga.Modalidade,
                Localizacao = vaga.Localizacao,
                SalarioMin = vaga.SalarioMin,
                SalarioMax = vaga.SalarioMax,
                Requisitos = vaga.Requisitos,
                Beneficios = vaga.Beneficios,
                Status = vaga.Status,
                DataCriacao = vaga.DataCriacao,
                NomeEmpresa = empresa.Nome,
                TotalCandidaturas = 0
            });
        }

        // PUT: api/Vagas/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateVaga(int id, [FromBody] CreateVagaDTO updateDto)
        {
            var vaga = await _context.Vagas.FindAsync(id);
            if (vaga == null)
                return NotFound();

            vaga.Titulo = updateDto.Titulo;
            vaga.Descricao = updateDto.Descricao;
            vaga.Especializacao = updateDto.Especializacao;
            vaga.NivelExperiencia = updateDto.NivelExperiencia;
            vaga.TipoContrato = updateDto.TipoContrato;
            vaga.Modalidade = updateDto.Modalidade;
            vaga.Localizacao = updateDto.Localizacao;
            vaga.SalarioMin = updateDto.SalarioMin;
            vaga.SalarioMax = updateDto.SalarioMax;
            vaga.Requisitos = updateDto.Requisitos;
            vaga.Beneficios = updateDto.Beneficios;
            vaga.DataExpiracao = updateDto.DataExpiracao;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // POST: api/Vagas/Candidatar
        [HttpPost("Candidatar")]
        public async Task<ActionResult> CandidatarVaga([FromBody] CandidaturaDTO candidaturaDto, [FromQuery] int alunoId)
        {
            var aluno = await _context.Alunos.FindAsync(alunoId);
            if (aluno == null)
                return NotFound("Aluno não encontrado");

            var vaga = await _context.Vagas
                .Include(v => v.Empresa)
                .FirstOrDefaultAsync(v => v.Id == candidaturaDto.VagaId);
            if (vaga == null)
                return NotFound("Vaga não encontrada");

            if (vaga.Status != "Aberta")
                return BadRequest("Vaga não está aberta para candidaturas");

            var candidaturaExistente = await _context.Candidaturas
                .FirstOrDefaultAsync(c => c.AlunoId == alunoId && c.VagaId == candidaturaDto.VagaId);

            if (candidaturaExistente != null)
                return BadRequest("Você já se candidatou a esta vaga");

            var candidatura = new Candidatura
            {
                AlunoId = alunoId,
                VagaId = candidaturaDto.VagaId,
                CartaApresentacao = candidaturaDto.CartaApresentacao,
                CurriculoUrl = candidaturaDto.CurriculoUrl
            };

            _context.Candidaturas.Add(candidatura);
            
            // SALVAR PRIMEIRO para gerar o ID da candidatura
            await _context.SaveChangesAsync();

            // AGORA criar as notificações com o ID correto
            var notificacaoEmpresa = new Notificacao
            {
                UsuarioId = vaga.EmpresaId,
                Tipo = "NovaCandidatura",
                Titulo = "Nova Candidatura",
                Mensagem = $"{aluno.Nome} se candidatou para a vaga de {vaga.Titulo}",
                VagaId = vaga.Id,
                CandidaturaId = candidatura.Id
            };
            _context.Notificacoes.Add(notificacaoEmpresa);

            // Criar notificação para a universidade do aluno (se houver)
            if (aluno.UniversidadeId.HasValue)
            {
                var notificacaoUniversidade = new Notificacao
                {
                    UsuarioId = aluno.UniversidadeId.Value,
                    Tipo = "NovaCandidatura",
                    Titulo = "Aluno se Candidatou",
                    Mensagem = $"{aluno.Nome} se candidatou para a vaga de {vaga.Titulo} na empresa {vaga.Empresa.Nome}",
                    VagaId = vaga.Id,
                    CandidaturaId = candidatura.Id
                };
                _context.Notificacoes.Add(notificacaoUniversidade);
            }

            // Salvar as notificações
            await _context.SaveChangesAsync();

            return Ok(new { mensagem = "Candidatura enviada com sucesso", candidaturaId = candidatura.Id });
        }

        // GET: api/Vagas/MinhasCandidaturas
        [HttpGet("MinhasCandidaturas")]
        public async Task<ActionResult<IEnumerable<CandidaturaResponseDTO>>> GetMinhasCandidaturas([FromQuery] int alunoId)
        {
            var candidaturas = await _context.Candidaturas
                .Include(c => c.Vaga)
                .ThenInclude(v => v.Empresa)
                .Where(c => c.AlunoId == alunoId)
                .Select(c => new CandidaturaResponseDTO
                {
                    Id = c.Id,
                    Vaga = new VagaDTO
                    {
                        Id = c.Vaga.Id,
                        Titulo = c.Vaga.Titulo,
                        Descricao = c.Vaga.Descricao,
                        Especializacao = c.Vaga.Especializacao,
                        NivelExperiencia = c.Vaga.NivelExperiencia,
                        TipoContrato = c.Vaga.TipoContrato,
                        Modalidade = c.Vaga.Modalidade,
                        Localizacao = c.Vaga.Localizacao,
                        SalarioMin = c.Vaga.SalarioMin,
                        SalarioMax = c.Vaga.SalarioMax,
                        Status = c.Vaga.Status,
                        DataCriacao = c.Vaga.DataCriacao,
                        NomeEmpresa = c.Vaga.Empresa.Nome
                    },
                    DataCandidatura = c.DataCandidatura,
                    Status = c.Status,
                    CartaApresentacao = c.CartaApresentacao
                })
                .ToListAsync();

            return Ok(candidaturas);
        }

        // GET: api/Vagas/MinhasVagas (Para empresas)
        [HttpGet("MinhasVagas")]
        public async Task<ActionResult<IEnumerable<VagaDTO>>> GetMinhasVagas([FromQuery] int empresaId)
        {
            var vagas = await _context.Vagas
                .Include(v => v.Empresa)
                .Include(v => v.Candidaturas)
                .Where(v => v.EmpresaId == empresaId)
                .Select(v => new VagaDTO
                {
                    Id = v.Id,
                    Titulo = v.Titulo,
                    Descricao = v.Descricao,
                    Especializacao = v.Especializacao,
                    NivelExperiencia = v.NivelExperiencia,
                    TipoContrato = v.TipoContrato,
                    Modalidade = v.Modalidade,
                    Localizacao = v.Localizacao,
                    SalarioMin = v.SalarioMin,
                    SalarioMax = v.SalarioMax,
                    Requisitos = v.Requisitos,
                    Beneficios = v.Beneficios,
                    Status = v.Status,
                    DataCriacao = v.DataCriacao,
                    NomeEmpresa = v.Empresa.Nome,
                    TotalCandidaturas = v.Candidaturas.Count
                })
                .ToListAsync();

            return Ok(vagas);
        }

        // GET: api/Vagas/5/Candidatos (Para empresas verem candidatos)
        [HttpGet("{vagaId}/Candidatos")]
        public async Task<ActionResult<IEnumerable<CandidatoResumoDTO>>> GetCandidatos(int vagaId)
        {
            var candidatos = await _context.Candidaturas
                .Include(c => c.Aluno)
                .Where(c => c.VagaId == vagaId)
                .Select(c => new CandidatoResumoDTO
                {
                    AlunoId = c.Aluno.Id,
                    Nome = c.Aluno.Nome,
                    Especializacao = c.Aluno.Especializacao,
                    Pontuacao = c.Aluno.Pontuacao,
                    LinkedIn = c.Aluno.LinkedIn,
                    GitHub = c.Aluno.GitHub
                })
                .ToListAsync();

            return Ok(candidatos);
        }

        // GET: api/Vagas/VerificarCandidatura
        [HttpGet("VerificarCandidatura")]
        public async Task<ActionResult<bool>> VerificarCandidatura([FromQuery] int vagaId, [FromQuery] int alunoId)
        {
            var candidatura = await _context.Candidaturas
                .FirstOrDefaultAsync(c => c.VagaId == vagaId && c.AlunoId == alunoId);
            
            return Ok(candidatura != null);
        }
    }
}
