
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
    options.AddPolicy("Frontend", policy =>
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod()));

var jwtKey = builder.Configuration["Jwt:Key"]!;

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,

            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidAudience = builder.Configuration["Jwt:Audience"],

            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(jwtKey)),

            ClockSkew = TimeSpan.FromSeconds(30)
        };
    });

builder.Services.AddAuthorization();

var app = builder.Build();

app.UseCors("Frontend");
app.UseAuthentication();
app.UseAuthorization();

// Criação do banco e dados iniciais
using (var db = new AppDataContext())
{
    db.Database.EnsureCreated();

    if (!db.Categorias.Any())
    {
        var categorias = new List<Categoria>
        {
            new() { Nome = "Tecnologia" },
            new() { Nome = "Games" },
            new() { Nome = "Livros" }
        };

        db.Categorias.AddRange(categorias);
        db.SaveChanges();

        db.Itens.AddRange(
            new Item
            {
                Nome = "C#",
                Descricao = "Linguagem de programação",
                CategoriaId = categorias[0].CategoriaId
            },
            new Item
            {
                Nome = "Godot",
                Descricao = "Engine para desenvolvimento de jogos",
                CategoriaId = categorias[1].CategoriaId
            },
            new Item
            {
                Nome = "Clean Code",
                Descricao = "Livro sobre boas práticas de programação",
                CategoriaId = categorias[2].CategoriaId
            });

        db.SaveChanges();
    }

    if (!db.Usuarios.Any(u => u.Email == "luiz@teste.com"))
    {
        db.Usuarios.Add(new Usuario
        {
            Nome = "Luiz",
            Email = "luiz@teste.com",
            Senha = BCrypt.Net.BCrypt.HashPassword("123456")
        });

        db.SaveChanges();
    }
}

app.MapGet("/", () => "API Sistema de Comentários funcionando!");

// Login
app.MapPost("/login", async (LoginDto dto) =>
{
    using var db = new AppDataContext();

    var usuario = await db.Usuarios
        .FirstOrDefaultAsync(u => u.Email == dto.Email);

    if (usuario is null ||
        !BCrypt.Net.BCrypt.Verify(dto.Senha, usuario.Senha))
    {
        return Results.Unauthorized();
    }

    var claims = new[]
    {
        new Claim(ClaimTypes.NameIdentifier, usuario.UsuarioId.ToString()),
        new Claim(ClaimTypes.Name, usuario.Nome),
        new Claim(ClaimTypes.Email, usuario.Email)
    };

    var key = new SymmetricSecurityKey(
        Encoding.UTF8.GetBytes(jwtKey));

    var token = new JwtSecurityToken(
        builder.Configuration["Jwt:Issuer"],
        builder.Configuration["Jwt:Audience"],
        claims,
        expires: DateTime.UtcNow.AddHours(
            double.Parse(builder.Configuration["Jwt:ExpiresHours"] ?? "3")),
        signingCredentials: new SigningCredentials(
            key, SecurityAlgorithms.HmacSha256));

    return Results.Ok(new
    {
        token = new JwtSecurityTokenHandler().WriteToken(token),
        usuario = new
        {
            usuario.UsuarioId,
            usuario.Nome,
            usuario.Email
        }
    });
});

// Listar itens
app.MapGet("/itens", async () =>
{
    using var db = new AppDataContext();

    var itens = await db.Itens
        .Include(i => i.Categoria)
        .Select(i => new
        {
            i.ItemId,
            i.Nome,
            i.Descricao,
            i.CategoriaId,
            Categoria = i.Categoria!.Nome,
            i.CriadoEm
        })
        .ToListAsync();

    return Results.Ok(itens);
}).RequireAuthorization();

// Detalhes de um item
app.MapGet("/itens/{id:int}", async (int id) =>
{
    using var db = new AppDataContext();

    var item = await db.Itens
        .Include(i => i.Categoria)
        .FirstOrDefaultAsync(i => i.ItemId == id);

    if (item is null)
        return Results.NotFound();

    return Results.Ok(new
    {
        item.ItemId,
        item.Nome,
        item.Descricao,
        item.CategoriaId,
        Categoria = item.Categoria!.Nome,
        item.CriadoEm
    });
}).RequireAuthorization();

// Listar comentários de um item
app.MapGet("/itens/{itemId:int}/comentarios", async (int itemId) =>
{
    using var db = new AppDataContext();

    if (!await db.Itens.AnyAsync(i => i.ItemId == itemId))
        return Results.NotFound("Item não encontrado.");

    var comentarios = await db.Comentarios
        .Where(c => c.ItemId == itemId)
        .Include(c => c.Usuario)
        .OrderByDescending(c => c.Data)
        .Select(c => new
        {
            c.ComentarioId,
            c.Texto,
            c.ItemId,
            c.Data,
            Autor = c.Usuario!.Nome,
            c.UsuarioId
        })
        .ToListAsync();

    return Results.Ok(comentarios);
}).RequireAuthorization();

// Criar comentário
app.MapPost("/itens/{itemId:int}/comentarios",
    async (int itemId, ComentarioDto dto, ClaimsPrincipal user) =>
{
    using var db = new AppDataContext();

    if (string.IsNullOrWhiteSpace(dto.Texto))
        return Results.BadRequest("Texto é obrigatório.");

    if (!await db.Itens.AnyAsync(i => i.ItemId == itemId))
        return Results.NotFound("Item não encontrado.");

    var usuarioId = int.Parse(
        user.FindFirstValue(ClaimTypes.NameIdentifier)!);

    var comentario = new Comentario
    {
        Texto = dto.Texto.Trim(),
        ItemId = itemId,
        UsuarioId = usuarioId
    };

    db.Comentarios.Add(comentario);
    await db.SaveChangesAsync();

    return Results.Created(
        $"/itens/{itemId}/comentarios",
        new
        {
            comentario.ComentarioId,
            comentario.Texto,
            comentario.ItemId,
            comentario.UsuarioId,
            comentario.Data
        });
}).RequireAuthorization();

// Excluir comentário (somente o autor)
app.MapDelete("/comentarios/{id:int}",
    async (int id, ClaimsPrincipal user) =>
{
    using var db = new AppDataContext();

    var comentario = await db.Comentarios.FindAsync(id);

    if (comentario is null)
        return Results.NotFound();

    var usuarioId = int.Parse(
        user.FindFirstValue(ClaimTypes.NameIdentifier)!);

    if (comentario.UsuarioId != usuarioId)
        return Results.Forbid();

    db.Comentarios.Remove(comentario);
    await db.SaveChangesAsync();

    return Results.NoContent();
}).RequireAuthorization();

app.Run();

record LoginDto(string Email, string Senha);
record ComentarioDto(string Texto);
