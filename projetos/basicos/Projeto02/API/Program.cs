var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// exercicio de fazer crud



//read n vai funcionar pois não existe produto eu n criei
app.MapGet("/api/produto/list", () =>){
    return produtos;
}
// olhar o codigo do prof para ver se mudou algo no dotnet
app.MapPost("/api/produto/cadastrar", () =>){
    Produto produto = new Produto();
    produto.Nome = "notebook";
    produtos.add(produto);
}








app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
