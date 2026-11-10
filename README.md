# Projeto .NET 8 + React + SQLite
# COLOCAR O REPO DA PROVA AQUI, O REPO BASICO CRIADO E COLOCAR A PROVA CORRIJIDA COM ALGUMAS OPÇÃOES
estava com dor de cabeça tem coisa que eu não fiz olhas os comentarios e o repo do professor
# COLOCAR PROJETO DE FRONT TBM
### jogar no gpt essa ultima prova que ele passou em 2025
https://careful-bite-81a.notion.site/2025-01-Desenvolvimento-Web-Avan-ado-Prova-A1-5-0-pontos-2143286c79b580f3bec2f61bc5dd6903  
Projeto desenvolvido durante as aulas utilizando:

- **.NET 8**
- **ASP.NET Core Web API**
- **Entity Framework Core 8**
- **SQLite**


## Menu de navegação 📍
1. [ANOTAÇAÕ ALEATORIO](#ANOTAÇÃO-ALEATORIA)
   - [Resumo](#de-forma-sucinta)
   - [Funcionamento](#como-funciona)
   - [Estrutura de diretórios](#estrutura-de-diretórios)
2. [Como começar](#preparando-o-terreno-)
   


# ANOTAÇÃO ALEATORIA

IMPORTANTE SE TIVER O PROJETO PRONTO PULE PARA TAL PAGINA....


> **Este projeto utiliza .NET 8.**

> **Todos os pacotes do Entity Framework Core utilizados neste projeto devem ser da versão 8.**


Para conferir a versão instalada:

```bash
dotnet --version
```

O resultado esperado deve ser algo semelhante a:

```text
8.0.xxx
```

Também é possível verificar todos os SDKs instalados:

```bash
dotnet --list-sdks
```

---

Uma possibilidade para organizar o projeto é utilizar dois repositórios, um para backend outro para front....

## Extensões do VS Code e AUTO SAVE

- C#
- .NET
- C# Dev Kit
- **RestClient**
- **SQLiteViewer**

> 💡 **Dica:** ative o **AUTO SAVE* no VS Code antes de começar.


# 🚀 PROJETO BACKEND DOTNET 8.0

> **Se o projeto da aula já estiver pronto, pule esta seção e vá para "Executando o Projeto".**

## 1. Criar a Solution

```bash
dotnet new sln -o MinhaSolucao
```

Entrar na pasta:

```bash
cd ./MinhaSolucao/
```

---

## 2. Criar a API

```bash
dotnet new webapi -n MinhaApi
```

---

## 3. Adicionar a API à Solution

```bash
dotnet sln add MinhaApi
```

---

# 🗄️ Banco de Dados

O projeto utiliza **Entity Framework Core 8 + SQLite**.

## Pacotes necessários

Instalar:

```bash
dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 8.0.0
dotnet add package Microsoft.EntityFrameworkCore.Design --version 8.0.0
```

Caso seja necessário instalar sem especificar a versão:

```bash
dotnet add package Microsoft.EntityFrameworkCore.Sqlite
dotnet add package Microsoft.EntityFrameworkCore.Design
```

> **Recomendação:** utilizar explicitamente a versão `8.0.0` para manter o ambiente padronizado.

---

# 🔄 Restaurar os Pacotes

Se o projeto já estiver pronto e tiver sido baixado do GitHub:

```bash
dotnet restore
```

Depois compile para verificar se está tudo funcionando:

```bash
dotnet build
```

Se não houver erros, o projeto está pronto para continuar.

---

# 🧩 Configuração do Banco

Antes de criar uma migration, verifique se:

- O modelo está criado;
- As propriedades estão corretas;
- O `AppDataContext` está configurado;
- O `DbSet` está criado;
- A conexão com o SQLite está configurada.

Por exemplo:

```csharp
public DbSet<Produto> Produtos { get; set; }
```

---

# 🏗️ Migrations

Depois de configurar os modelos e o `AppDataContext`, crie a primeira migration:

```bash
dotnet ef migrations add InitialCreate
```

---

# ❌ Erro: `dotnet ef` não encontrado

Se o comando acima apresentar um erro informando que o Entity Framework não foi encontrado, instale a ferramenta:

```bash
dotnet tool install --global dotnet-ef --version 8.0.0
```

Depois teste:

```bash
dotnet ef
```

Se aparecer a lista de comandos do Entity Framework, a instalação foi concluída.

---

## 🗃️ UPDATE o Banco

Depois de criar a migration:

```bash
dotnet ef database update
```

Esse comando aplica as migrations e cria ou atualiza o banco SQLite.

---

Sempre que houver uma alteração nos modelos que precise ser refletida no banco, crie uma nova migration.

Por exemplo, se adicionar uma nova propriedade:

```bash
dotnet ef migrations add AdicionarNovaPropriedade
```

Depois:

```bash
dotnet ef database update
```

## FROTEND

Criar um projeto React utilizando TypeScript:

```bash
npx create-react-app meuprojeto --template typescript
```

Entrar na pasta:

```bash
cd meuprojeto
```

Instalar as dependências:

```bash
npm i
```

Executar:

```bash
npm start
```

---



# 🌐 Exemplo de CODIGO
COLOCAR AQUI CODIGO QUE GERA DUVIDA IGUAL AQUELE BUSCA COM 3 CAMPOS NO URL, COLOCAR AQUI TBM AQUELA LISTA DE ATRIBUTOS, E TBM ENTIDADE COM TABELA

Exemplo de endpoint para pesquisar um produto pelo nome:


# ⚛️ Frontend

Dentro da pasta do React:

```bash
npm i
```

Depois:

```bash
npm start
```

---

# 📚 Material da Aula

Material utilizado durante a aula sobre conexão da aplicação com banco de dados:

**Notion — C# Conexão da Aplicação com Banco de Dados**

https://careful-bite-81a.a.notion.site/C-Conex-o-da-Aplica-o-com-Banco-de-Dados-f943286c79b58278929281352f483d19

---

