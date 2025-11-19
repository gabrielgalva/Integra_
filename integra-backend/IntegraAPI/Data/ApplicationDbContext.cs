using Microsoft.EntityFrameworkCore;
using IntegraAPI.Models;

namespace IntegraAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        // Usuários
        public DbSet<Aluno> Alunos { get; set; }
        public DbSet<Empresa> Empresas { get; set; }
        public DbSet<Universidade> Universidades { get; set; }

        // Cursos e Aulas
        public DbSet<Curso> Cursos { get; set; }
        public DbSet<Aula> Aulas { get; set; }
        public DbSet<InscricaoCurso> InscricoesCursos { get; set; }
        public DbSet<ProgressoAula> ProgressosAulas { get; set; }

        // Projetos
        public DbSet<Projeto> Projetos { get; set; }
        public DbSet<InscricaoProjeto> InscricoesProjetos { get; set; }

        // Vagas e Candidaturas
        public DbSet<Vaga> Vagas { get; set; }
        public DbSet<Candidatura> Candidaturas { get; set; }

        // Notificações e Avaliações
        public DbSet<Notificacao> Notificacoes { get; set; }
        public DbSet<AvaliacaoPortfolio> AvaliacoesPortfolio { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configuração de herança TPH (Table Per Hierarchy)
            modelBuilder.Entity<Usuario>()
                .HasDiscriminator<string>("TipoUsuario")
                .HasValue<Aluno>("aluno")
                .HasValue<Empresa>("empresa")
                .HasValue<Universidade>("universidade");

            // Índices únicos
            modelBuilder.Entity<Usuario>()
                .HasIndex(u => u.Email)
                .IsUnique();

            // Configurações de relacionamentos
            modelBuilder.Entity<InscricaoCurso>()
                .HasIndex(ic => new { ic.AlunoId, ic.CursoId })
                .IsUnique();

            modelBuilder.Entity<ProgressoAula>()
                .HasIndex(pa => new { pa.AlunoId, pa.AulaId })
                .IsUnique();

            modelBuilder.Entity<InscricaoProjeto>()
                .HasIndex(ip => new { ip.AlunoId, ip.ProjetoId })
                .IsUnique();

            modelBuilder.Entity<Candidatura>()
                .HasIndex(c => new { c.AlunoId, c.VagaId })
                .IsUnique();

            // Avaliação de portfólio - uma avaliação por candidatura por universidade
            modelBuilder.Entity<AvaliacaoPortfolio>()
                .HasIndex(a => new { a.CandidaturaId, a.UniversidadeId })
                .IsUnique();

            // Configurar delete behavior para evitar ciclos de cascade
            modelBuilder.Entity<Vaga>()
                .HasMany(v => v.Candidaturas)
                .WithOne(c => c.Vaga)
                .HasForeignKey(c => c.VagaId)
                .OnDelete(DeleteBehavior.NoAction);

            // AvaliacaoPortfolio - evitar cascade delete cycles
            modelBuilder.Entity<AvaliacaoPortfolio>()
                .HasOne(a => a.Candidatura)
                .WithMany()
                .HasForeignKey(a => a.CandidaturaId)
                .OnDelete(DeleteBehavior.NoAction);

            modelBuilder.Entity<AvaliacaoPortfolio>()
                .HasOne(a => a.Universidade)
                .WithMany()
                .HasForeignKey(a => a.UniversidadeId)
                .OnDelete(DeleteBehavior.NoAction);

            // Notificações - evitar cascade na Candidatura
            modelBuilder.Entity<Notificacao>()
                .HasOne(n => n.Candidatura)
                .WithMany()
                .HasForeignKey(n => n.CandidaturaId)
                .OnDelete(DeleteBehavior.NoAction);

            modelBuilder.Entity<Notificacao>()
                .HasOne(n => n.Vaga)
                .WithMany()
                .HasForeignKey(n => n.VagaId)
                .OnDelete(DeleteBehavior.NoAction);
        }
    }
}
