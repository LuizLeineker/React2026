using Microsoft.AspNetCore.Mvc;  // se não tiver da erro no [FromRoute] e [FromBody]
// eu add dotnet add package Microsoft.EntityFrameworkCore.Design e o dotnet add package Microsoft.EntityFrameworkCore.Design
// PARA BANCO ESTÁ EM CIMA
//TESTAR OS ERROS DESSE CODIGO, VERIFICAR BANCO + CREATE (QUE ESTÁ DANDO ERRO TBM)
// VER COMO POSSO FAZER PARA TER MAIS DE UMA VERSAO DO DOTNET EM CASA A 7 E A 8
//PARA CODAR 2 PROJETO IGUAL PARA COPIAR E COLAR


// comentarios do prof --------------------------------------------
//REST CLIENT - Extensão do VSCODE

//TERMINAL
//1 - Criar solução
//2 - Entrar na pasta da solução
//3 - Criar o projeto
//4 - Vincular o projeto para a solução
// Console.Clear();
//-----------------------------------------------------------------

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

List<Produto> produtos = new List<Produto>();

// comenatarios professor -------------------------------------------
//FUNCIONALIDADES - EndPoints
//Requisições
// - Método HTTP
// - URL
// - Opcional - Corpo/Parâmetros de URL

//Resposta
// - Dado/Informação/Mensagem
// - Código de Status HTTP
// -----------------------------------------------------------------


//GET: http://localhost:5195/
app.MapGet("/", () => "API do Ecommerce");

// LISTAR
app.MapGet("/api/produto/listar", () =>
{
    if (produtos.Count == 0)
    {
        return Results.BadRequest("A lista de produtos está vazia");
    }
    return Results.Ok(produtos);
});

// CREATE
//POST: /api/produto/cadastrar
app.MapPost("/api/produto/cadastrar", (Produto? produto) =>
{

    if (produto is null)
    {
        return Results.BadRequest("O produto não pode ser nulo");
    }

    if (produto.Nome == "")
    {
        return Results.BadRequest("O nome não pode ser vazio");
    }

    foreach (Produto produtoCadastrado in produtos)
    {
        if (produtoCadastrado.Nome == produto.Nome)
        {
            return Results.BadRequest("Já existe um produto com o mesmo nome");
        }
    }
    produtos.Add(produto);
    return Results.Created("", produto);
});

// READ - SEACH MANEIRA 1
app.MapGet("/api/produto/buscar/{nome}", (string nome) =>
{
    foreach (Produto produtoCadastrado in produtos)
    {
        if (produtoCadastrado.Nome == nome)
        {
            return Results.Ok(produtoCadastrado);
        }
    }
    return Results.NotFound("Produto não encontrado!");
});

// READ SEARCH MANEIRA 2
app.MapGet("/api/produto/search/{nome}", (string nome) =>
{
    Produto? produtoEncontrado = produtos.FirstOrDefault( x => x.Nome == nome); 
    if(produtoEncontrado is null)
        return Results.NotFound("Produto não econtrado");

    return Results.Ok(produtoEncontrado);
});


//DELETE 
app.MapDelete("/api/produto/remover/{id}", (string id) =>
{
    //Expressão lambda
    Produto? produtoEncontrado = produtos.FirstOrDefault(x => x.Id == id);
    if (produtoEncontrado is null)
    {
        return Results.NotFound("Produto não encontrado!");
    }
    produtos.Remove(produtoEncontrado);
    return Results.Ok(produtoEncontrado);    
});

// UPDATE
app.MapPut("/api/produto/alterar/{id}", 
    ([FromRoute] string id, 
    [FromBody] Produto produtoAlterado) =>
{
    //Expressão lambda
    Produto? produtoEncontrado = produtos.FirstOrDefault(x => x.Id == id);
    if (produtoEncontrado is null)
    {
        return Results.NotFound("Produto não encontrado!");
    }
    
    produtoEncontrado.Nome = produtoAlterado.Nome;
    return Results.Ok(produtoEncontrado);    
});

app.Run();




