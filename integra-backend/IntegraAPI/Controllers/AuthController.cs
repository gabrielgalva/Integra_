using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using IntegraAPI.Data;
using IntegraAPI.DTOs;
using IntegraAPI.Models;
using System.Security.Cryptography;
using System.Text;

namespace IntegraAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IConfiguration _configuration;

        public AuthController(ApplicationDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        // POST: api/Auth/Login
        [HttpPost("Login")]
        public async Task<ActionResult<LoginResponseDTO>> Login([FromBody] LoginRequestDTO loginDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(new LoginResponseDTO
                    {
                        Sucesso = false,
                        Mensagem = "Dados inválidos"
                    });
                }

                // Verifica o tipo de usuário e busca na tabela correta
                Usuario? usuario = null;

                switch (loginDto.TipoUsuario.ToLower())
                {
                    case "aluno":
                        usuario = await _context.Alunos
                            .FirstOrDefaultAsync(a => a.Email == loginDto.Email && a.Ativo);
                        break;
                    case "empresa":
                        usuario = await _context.Empresas
                            .FirstOrDefaultAsync(e => e.Email == loginDto.Email && e.Ativo);
                        break;
                    case "universidade":
                        usuario = await _context.Universidades
                            .FirstOrDefaultAsync(u => u.Email == loginDto.Email && u.Ativo);
                        break;
                    default:
                        return BadRequest(new LoginResponseDTO
                        {
                            Sucesso = false,
                            Mensagem = "Tipo de usuário inválido"
                        });
                }

                if (usuario == null)
                {
                    return Unauthorized(new LoginResponseDTO
                    {
                        Sucesso = false,
                        Mensagem = "Email ou senha incorretos"
                    });
                }

                // Verifica a senha
                var senhaHash = HashPassword(loginDto.Senha);
                if (usuario.SenhaHash != senhaHash)
                {
                    return Unauthorized(new LoginResponseDTO
                    {
                        Sucesso = false,
                        Mensagem = "Email ou senha incorretos"
                    });
                }

                // Gera token (simplificado - em produção use JWT)
                var token = GerarToken(usuario);

                // LOG para debug - REMOVER em produção
                Console.WriteLine($"[LOGIN DEBUG] Tipo: {usuario.TipoUsuario}, Email: {usuario.Email}, ID: {usuario.Id}");

                return Ok(new LoginResponseDTO
                {
                    Sucesso = true,
                    Mensagem = "Login realizado com sucesso",
                    Token = token,
                    Usuario = new UsuarioResponseDTO
                    {
                        Id = usuario.Id,
                        Nome = usuario.Nome,
                        Email = usuario.Email,
                        TipoUsuario = usuario.TipoUsuario
                    }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new LoginResponseDTO
                {
                    Sucesso = false,
                    Mensagem = $"Erro interno: {ex.Message}"
                });
            }
        }

        // POST: api/Auth/Register/Aluno
        [HttpPost("Register/Aluno")]
        public async Task<ActionResult<RegisterResponseDTO>> RegisterAluno([FromBody] RegisterAlunoDTO registerDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(new RegisterResponseDTO
                    {
                        Sucesso = false,
                        Mensagem = "Dados inválidos"
                    });
                }

                // Verifica se o email já existe
                if (await _context.Alunos.AnyAsync(a => a.Email == registerDto.Email))
                {
                    return BadRequest(new RegisterResponseDTO
                    {
                        Sucesso = false,
                        Mensagem = "Email já cadastrado"
                    });
                }

                var aluno = new Aluno
                {
                    Nome = registerDto.Nome,
                    Email = registerDto.Email,
                    SenhaHash = HashPassword(registerDto.Password),
                    Matricula = registerDto.Matricula,
                    Especializacao = registerDto.Especializacao,
                    LinkedIn = registerDto.LinkedIn,
                    GitHub = registerDto.GitHub
                };

                _context.Alunos.Add(aluno);
                await _context.SaveChangesAsync();

                return Ok(new RegisterResponseDTO
                {
                    Sucesso = true,
                    Mensagem = "Aluno cadastrado com sucesso",
                    UsuarioId = aluno.Id
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new RegisterResponseDTO
                {
                    Sucesso = false,
                    Mensagem = $"Erro ao cadastrar: {ex.Message}"
                });
            }
        }

        // POST: api/Auth/Register/Empresa
        [HttpPost("Register/Empresa")]
        public async Task<ActionResult<RegisterResponseDTO>> RegisterEmpresa([FromBody] RegisterEmpresaDTO registerDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(new RegisterResponseDTO
                    {
                        Sucesso = false,
                        Mensagem = "Dados inválidos"
                    });
                }

                // Verifica se o email já existe
                if (await _context.Empresas.AnyAsync(e => e.Email == registerDto.Email))
                {
                    return BadRequest(new RegisterResponseDTO
                    {
                        Sucesso = false,
                        Mensagem = "Email já cadastrado"
                    });
                }

                var empresa = new Empresa
                {
                    Nome = registerDto.Nome,
                    Email = registerDto.Email,
                    SenhaHash = HashPassword(registerDto.Password),
                    CNPJ = registerDto.CNPJ,
                    Descricao = registerDto.Descricao,
                    Website = registerDto.Website
                };

                _context.Empresas.Add(empresa);
                await _context.SaveChangesAsync();

                return Ok(new RegisterResponseDTO
                {
                    Sucesso = true,
                    Mensagem = "Empresa cadastrada com sucesso",
                    UsuarioId = empresa.Id
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new RegisterResponseDTO
                {
                    Sucesso = false,
                    Mensagem = $"Erro ao cadastrar: {ex.Message}"
                });
            }
        }

        // POST: api/Auth/Register/Universidade
        [HttpPost("Register/Universidade")]
        public async Task<ActionResult<RegisterResponseDTO>> RegisterUniversidade([FromBody] RegisterUniversidadeDTO registerDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(new RegisterResponseDTO
                    {
                        Sucesso = false,
                        Mensagem = "Dados inválidos"
                    });
                }

                // Verifica se o email já existe
                if (await _context.Universidades.AnyAsync(u => u.Email == registerDto.Email))
                {
                    return BadRequest(new RegisterResponseDTO
                    {
                        Sucesso = false,
                        Mensagem = "Email já cadastrado"
                    });
                }

                var universidade = new Universidade
                {
                    Nome = registerDto.Nome,
                    Email = registerDto.Email,
                    SenhaHash = HashPassword(registerDto.Password),
                    NomeInstituicao = registerDto.NomeInstituicao,
                    Endereco = registerDto.Endereco,
                    Telefone = registerDto.Telefone
                };

                _context.Universidades.Add(universidade);
                await _context.SaveChangesAsync();

                return Ok(new RegisterResponseDTO
                {
                    Sucesso = true,
                    Mensagem = "Universidade cadastrada com sucesso",
                    UsuarioId = universidade.Id
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new RegisterResponseDTO
                {
                    Sucesso = false,
                    Mensagem = $"Erro ao cadastrar: {ex.Message}"
                });
            }
        }

        // Método auxiliar para hash de senha
        private string HashPassword(string password)
        {
            using (var sha256 = SHA256.Create())
            {
                var hashedBytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(password));
                return Convert.ToBase64String(hashedBytes);
            }
        }

        // Método auxiliar para gerar token (simplificado)
        private string GerarToken(Usuario usuario)
        {
            // Em produção, use JWT com claims apropriadas
            var token = Convert.ToBase64String(Guid.NewGuid().ToByteArray());
            return $"Bearer_{usuario.TipoUsuario}_{token}";
        }
    }
}
