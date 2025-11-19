using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace IntegraAPI.Migrations
{
    /// <inheritdoc />
    public partial class quarta : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "EmpresaId",
                table: "Projetos",
                type: "int",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Projetos_EmpresaId",
                table: "Projetos",
                column: "EmpresaId");

            migrationBuilder.AddForeignKey(
                name: "FK_Projetos_Usuario_EmpresaId",
                table: "Projetos",
                column: "EmpresaId",
                principalTable: "Usuario",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Projetos_Usuario_EmpresaId",
                table: "Projetos");

            migrationBuilder.DropIndex(
                name: "IX_Projetos_EmpresaId",
                table: "Projetos");

            migrationBuilder.DropColumn(
                name: "EmpresaId",
                table: "Projetos");
        }
    }
}
