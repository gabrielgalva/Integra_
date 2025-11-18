using Microsoft.EntityFrameworkCore;
using IntegraAPI.Data;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// Configuração do DbContext com SQL Server
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Configuração de CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins(
            "http://localhost:3000",
            "http://localhost:3001"
        )
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials();
    });
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// ----------------------------------------------------
// 🔥 Sempre habilitar Swagger (DEV e PROD)
// ----------------------------------------------------
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Integra API v1");
    c.RoutePrefix = "swagger";
});

// ----------------------------------------------------
// Ordem correta dos middlewares
// ----------------------------------------------------
app.UseRouting();

app.UseCors("AllowFrontend");

// HTTPS opcional (comente se estiver usando localhost sem https)
// app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
