using Microsoft.AspNetCore.Mvc;  // se não tiver da erro no [FromRoute] e [FromBody]

var builder = WebApplication.CreateBuilder(args);
// habiltar CORS OLHAR REPO PROFESSOR
// USAR options.add policy e app.use cors


//REGISTRO DO BANCOOOOOO!
builder.Services.AddDbContext<AppDataContext>();

var app = builder.Build();

// TABELAS
List<Produto> produtos = new List<Produto>();


app.MapGet("/", () => "API do Ecommerce");




// CRUD
// C - CREATE 
app.MapPost("/api/produto/cadastrar", 
    ([FromBody] Produto? produto,
    [FromServices] AppDataContext ctx) =>
{
    if (produto is null)
    {
        return Results.BadRequest("O produto não pode ser nulo");
    }

    if (produto.Nome == "")
    {
        return Results.BadRequest("O nome não pode ser vazio");
    }

    //Expressão lambda
    Produto? produtoEncontrado = ctx.Produtos.FirstOrDefault(x => x.Nome == produto.Nome);
    if (produtoEncontrado is not null)
    {
        return Results.BadRequest("Esse produto ja existe!");
    }

    ctx.Produtos.Add(produto);
    ctx.SaveChanges();
    return Results.Created("", produto);
});

// R - READ LIST 
app.MapGet("/api/produto/listar", (
    [FromServices] AppDataContext ctx) =>
{
    if (ctx.Produtos.Count() == 0)
    {
        return Results.BadRequest("A lista de produtos está vazia");
    }
    return Results.Ok(ctx.Produtos.ToList());
});

//R - SEARCH
app.MapGet("/api/produto/buscar/{nome}", 
    ([FromRoute] string nome,
    [FromServices] AppDataContext ctx) =>
{
    //Expressão lambda
    Produto? produtoEncontrado = ctx.Produtos.FirstOrDefault(x => x.Nome == nome);
    if (produtoEncontrado is null)
    {
        return Results.NotFound("Produto não encontrado!");
    }
    return Results.Ok(produtoEncontrado);    
});

//D - DELETE
app.MapDelete("/api/produto/remover/{id}", 
    ([FromRoute] string id,
    [FromServices] AppDataContext ctx) =>
{
    //Expressão lambda
    Produto? produtoEncontrado = ctx.Produtos.Find(id);
    if (produtoEncontrado is null)
    {
        return Results.NotFound("Produto não encontrado!");
    }
    ctx.Produtos.Remove(produtoEncontrado);
    ctx.SaveChanges();
    return Results.Ok(produtoEncontrado);    
});

//U - UPDATE
app.MapPut("/api/produto/alterar/{id}", 
    ([FromRoute] string id, 
    [FromBody] Produto produtoAlterado,
    [FromServices] AppDataContext ctx) =>
{
    
    Produto? produtoEncontrado = ctx.Produtos.Find(id);
    if (produtoEncontrado is null)
    {
        return Results.NotFound("Produto não encontrado!");
    }
    
    produtoEncontrado.Nome = produtoAlterado.Nome;
    produtoEncontrado.Valor = produtoAlterado.Valor;
    ctx.Produtos.Update(produtoEncontrado);
    ctx.SaveChanges();
    return Results.Ok(produtoEncontrado);    
});


app.Run();
