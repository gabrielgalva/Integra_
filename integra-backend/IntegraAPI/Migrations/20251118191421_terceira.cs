using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace IntegraAPI.Migrations
{
    /// <inheritdoc />
    public partial class terceira : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "ProjetoId",
                table: "Notificacoes",
                type: "int",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ProjetoId",
                table: "Notificacoes");
        }
    }
}
