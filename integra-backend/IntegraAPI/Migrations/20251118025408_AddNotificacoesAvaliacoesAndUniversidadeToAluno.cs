using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace IntegraAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddNotificacoesAvaliacoesAndUniversidadeToAluno : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "UniversidadeId",
                table: "Usuario",
                type: "int",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "AvaliacoesPortfolio",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CandidaturaId = table.Column<int>(type: "int", nullable: false),
                    UniversidadeId = table.Column<int>(type: "int", nullable: false),
                    Nota = table.Column<int>(type: "int", nullable: false),
                    Comentario = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    Aprovado = table.Column<bool>(type: "bit", nullable: false),
                    DataAvaliacao = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AvaliacoesPortfolio", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AvaliacoesPortfolio_Candidaturas_CandidaturaId",
                        column: x => x.CandidaturaId,
                        principalTable: "Candidaturas",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_AvaliacoesPortfolio_Usuario_UniversidadeId",
                        column: x => x.UniversidadeId,
                        principalTable: "Usuario",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Notificacoes",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UsuarioId = table.Column<int>(type: "int", nullable: false),
                    Tipo = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Titulo = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Mensagem = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    Lida = table.Column<bool>(type: "bit", nullable: false),
                    DataCriacao = table.Column<DateTime>(type: "datetime2", nullable: false),
                    VagaId = table.Column<int>(type: "int", nullable: true),
                    CandidaturaId = table.Column<int>(type: "int", nullable: true),
                    CursoId = table.Column<int>(type: "int", nullable: true),
                    AvaliacaoPortfolioId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Notificacoes", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Notificacoes_AvaliacoesPortfolio_AvaliacaoPortfolioId",
                        column: x => x.AvaliacaoPortfolioId,
                        principalTable: "AvaliacoesPortfolio",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Notificacoes_Candidaturas_CandidaturaId",
                        column: x => x.CandidaturaId,
                        principalTable: "Candidaturas",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Notificacoes_Cursos_CursoId",
                        column: x => x.CursoId,
                        principalTable: "Cursos",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Notificacoes_Usuario_UsuarioId",
                        column: x => x.UsuarioId,
                        principalTable: "Usuario",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Notificacoes_Vagas_VagaId",
                        column: x => x.VagaId,
                        principalTable: "Vagas",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateIndex(
                name: "IX_Usuario_UniversidadeId",
                table: "Usuario",
                column: "UniversidadeId");

            migrationBuilder.CreateIndex(
                name: "IX_AvaliacoesPortfolio_CandidaturaId_UniversidadeId",
                table: "AvaliacoesPortfolio",
                columns: new[] { "CandidaturaId", "UniversidadeId" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_AvaliacoesPortfolio_UniversidadeId",
                table: "AvaliacoesPortfolio",
                column: "UniversidadeId");

            migrationBuilder.CreateIndex(
                name: "IX_Notificacoes_AvaliacaoPortfolioId",
                table: "Notificacoes",
                column: "AvaliacaoPortfolioId");

            migrationBuilder.CreateIndex(
                name: "IX_Notificacoes_CandidaturaId",
                table: "Notificacoes",
                column: "CandidaturaId");

            migrationBuilder.CreateIndex(
                name: "IX_Notificacoes_CursoId",
                table: "Notificacoes",
                column: "CursoId");

            migrationBuilder.CreateIndex(
                name: "IX_Notificacoes_UsuarioId",
                table: "Notificacoes",
                column: "UsuarioId");

            migrationBuilder.CreateIndex(
                name: "IX_Notificacoes_VagaId",
                table: "Notificacoes",
                column: "VagaId");

            migrationBuilder.AddForeignKey(
                name: "FK_Usuario_Usuario_UniversidadeId",
                table: "Usuario",
                column: "UniversidadeId",
                principalTable: "Usuario",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Usuario_Usuario_UniversidadeId",
                table: "Usuario");

            migrationBuilder.DropTable(
                name: "Notificacoes");

            migrationBuilder.DropTable(
                name: "AvaliacoesPortfolio");

            migrationBuilder.DropIndex(
                name: "IX_Usuario_UniversidadeId",
                table: "Usuario");

            migrationBuilder.DropColumn(
                name: "UniversidadeId",
                table: "Usuario");
        }
    }
}
