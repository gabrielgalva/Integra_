using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using IntegraAPI.Data;
using IntegraAPI.DTOs;
using IntegraAPI.Models;

namespace IntegraAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NotificacoesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public NotificacoesController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Notificacoes/Usuario/{usuarioId}
        [HttpGet("Usuario/{usuarioId}")]
        public async Task<ActionResult<IEnumerable<NotificacaoDTO>>> GetNotificacoesUsuario(int usuarioId)
        {
            var notificacoes = await _context.Notificacoes
                .Where(n => n.UsuarioId == usuarioId)
                .OrderByDescending(n => n.DataCriacao)
                .Select(n => new NotificacaoDTO
                {
                    Id = n.Id,
                    Tipo = n.Tipo,
                    Titulo = n.Titulo,
                    Mensagem = n.Mensagem,
                    Lida = n.Lida,
                    DataCriacao = n.DataCriacao,
                    VagaId = n.VagaId,
                    CandidaturaId = n.CandidaturaId,
                    CursoId = n.CursoId,
                    AvaliacaoId = n.AvaliacaoPortfolioId
                })
                .ToListAsync();

            return Ok(notificacoes);
        }

        // GET: api/Notificacoes/NaoLidas/{usuarioId}
        [HttpGet("NaoLidas/{usuarioId}")]
        public async Task<ActionResult<int>> GetNotificacoesNaoLidas(int usuarioId)
        {
            var count = await _context.Notificacoes
                .Where(n => n.UsuarioId == usuarioId && !n.Lida)
                .CountAsync();

            return Ok(count);
        }

        // PUT: api/Notificacoes/{id}/MarcarLida
        [HttpPut("{id}/MarcarLida")]
        public async Task<IActionResult> MarcarComoLida(int id)
        {
            var notificacao = await _context.Notificacoes.FindAsync(id);
            if (notificacao == null)
                return NotFound();

            notificacao.Lida = true;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // PUT: api/Notificacoes/MarcarTodasLidas/{usuarioId}
        [HttpPut("MarcarTodasLidas/{usuarioId}")]
        public async Task<IActionResult> MarcarTodasLidas(int usuarioId)
        {
            await _context.Notificacoes
                .Where(n => n.UsuarioId == usuarioId && !n.Lida)
                .ExecuteUpdateAsync(n => n.SetProperty(p => p.Lida, true));

            return NoContent();
        }

        // DELETE: api/Notificacoes/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletarNotificacao(int id)
        {
            var notificacao = await _context.Notificacoes.FindAsync(id);
            if (notificacao == null)
                return NotFound();

            _context.Notificacoes.Remove(notificacao);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
