# 🚀 Guia de Consulta Rápida: .NET 8 + React + SQLite

Material de apoio estruturado para consulta rápida durante a prova de **Desenvolvimento Web Avançado**.

**Stack utilizada:**
- **.NET 8** (ASP.NET Core Web API)
- **Entity Framework Core 8** + **SQLite**
- **React** + **TypeScript**

---

## 📍 Sumário de Navegação

1. [📝 Minhas Anotações e Dicas Pessoais](#-minhas-anotações-e-dicas-pessoais)
2. [⚡ Cenário de Prova: Projeto já veio pronto!](#-cenário-de-prova-projeto-já-veio-pronto)
3. [🛠️ Preparando o Ambiente (VS Code e SDK)](#-preparando-o-ambiente-vs-code-e-sdk)
4. [🔙 Backend: Criando do Zero (.NET 8)](#-backend-criando-do-zero-net-8)
5. [🗄️ Banco de Dados, Migrations e Troubleshooting (EF Core 8)](#-banco-de-dados-migrations-e-troubleshooting-ef-core-8)
6. [🔗 Relacionamentos entre Tabelas (EF Core 1:1, 1:N, N:N)](#-relacionamentos-entre-tabelas-ef-core-11-1n-nn)
7. [⚛️ Frontend: Setup e Organização (React + TS)](#1.-Comandos-Básicos)
8. [💻 Códigos Base do Frontend (Cola Rápida)](#-códigos-base-do-frontend-cola-rápida)
9. [📚 Links Úteis e Checklist Pré-Prova](#-links-úteis-e-checklist-pré-prova)

---

## 📝 Minhas Anotações e Dicas Pessoais

> 💡 **Espaço dedicado às suas anotações rápidas, atalhos mentais e lembretes para a hora da prova.**

- O ambiente da prova usa **.NET 8.0**. Todos os pacotes do Entity Framework (`Sqlite`, `Design`, `dotnet-ef`) devem estar cravados na versão `8.0.0`
- **Ordem de Ataque na Prova:**
  1. Se o repositório já vier pronto, não perca tempo criando solução/projeto. Vá direto para `dotnet restore`, `dotnet ef database update` e `dotnet run`.
  2. Se precisar mexer no banco: altere as *Models* $\rightarrow$ confira o `AppDataContext` $\rightarrow$ gere nova *Migration* $\rightarrow$ rode `database update`.
  3. Em questões de relacionamento, identifique primeiro a cardinalidade (`1:1`, `1:N` ou `N:N`) e marque onde fica a Chave Estrangeira (`FK`) antes de escrever código.
- **Dicas de Front & VS Code:**
  - Ative o **Auto Save** logo que abrir o VS Code (`File > Auto Save`).
  - No VS Code, use `Ctrl + ;` para comentar/descomentar linhas rapidamente.
  - Lembre-se que no React o `useEffect` roda ao abrir a tela, e para exibir dados de uma API na página você precisará guardar o retorno em um `useState`.
  - Para criar o react usar o documento manualErro
---
-TSCONFIG
```bash
"target": "es6",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noFallthroughCasesInSwitch": true,
    "module": "esnext",
    "moduleResolution": "bundler",
```  

---

## ⚡ Cenário de Prova: Projeto já veio pronto!

> **Pule a criação do zero!** Se o professor já disponibilizou o repositório pronto no GitHub, siga apenas estes passos na pasta de cada projeto:

### 1. Rodar o Backend (na pasta da API)

```bash
dotnet restore                 # Restaura os pacotes
dotnet build                   # Verifica se há erros de compilação
dotnet ef database update      # Cria/Atualiza o banco SQLite com base nas migrations existentes
dotnet run                     # Inicia a API
```

### 2. Rodar o Frontend (na pasta do React)

```bash
npm i                          # Instala a pasta node_modules
npm start                      # Inicia o servidor React no navegador
```

---

## 🛠️ Preparando o Ambiente (VS Code e SDK)

- **Ative o AUTO SAVE** no VS Code (`File > Auto Save`) antes de começar.
- **Extensões recomendadas:** C#, C# Dev Kit, .NET, **RestClient**, **SQLiteViewer**.

### Verificar versão do .NET (deve ser `8.0.xxx`)

```bash
dotnet --version
dotnet --list-sdks
```

---

## 🔙 Backend: Criando do Zero (.NET 8)

Execute estes comandos apenas caso precise estruturar a API do zero:

```bash
# 1. Criar a Solution e entrar na pasta
dotnet new sln -o MinhaSolucao
cd ./MinhaSolucao/

# 2. Criar o projeto Web API
dotnet new webapi -n MinhaApi

# 3. Vincular a API à Solution
dotnet sln add MinhaApi
```

---

## 🗄️ Banco de Dados, Migrations e Troubleshooting (EF Core 8)

### 1. Instalar Pacotes (dentro da pasta da API)

```bash
dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 8.0.0
dotnet add package Microsoft.EntityFrameworkCore.Design --version 8.0.0
```

### 2. Checklist antes da Migration

Verifique se você já criou:
- [ ] A classe/tabela de Modelo (ex: `Produto.cs`, `Tarefa.cs`) com suas propriedades;
- [ ] A classe `AppDataContext` herdando de `DbContext`;
- [ ] O `DbSet` no contexto (ex: `public DbSet<Produto> Produtos { get; set; }`);
- [ ] A string de conexão com o SQLite no `Program.cs` ou `OnConfiguring`.

### 3. Criar e Aplicar Migrations

```bash
# Criar a primeira migration
dotnet ef migrations add InitialCreate

# Aplicar no banco SQLite
dotnet ef database update
```

> 🔄 **Alterou alguma Model depois?** Sempre que adicionar ou mudar uma propriedade de uma classe, gere uma nova migration e atualize o banco:
> ```bash
> dotnet ef migrations add NomeDaMigracaoParaAlteracao
> dotnet ef database update
> ```

### 4. Troubleshooting (Erros Comuns de EF Core)

**❌ Erro: `dotnet ef` não encontrado ou arquivo não encontrado**
```bash
dotnet tool install --global dotnet-ef --version 8.0.0
# Se já estiver instalado e precisar atualizar:
# dotnet tool update --global dotnet-ef --version 8.0.0
```

**❌ Erro relacionado à versão dos pacotes (corrigindo para `8.0.0`)**
```bash
dotnet remove package Microsoft.EntityFrameworkCore.Sqlite
dotnet remove package Microsoft.EntityFrameworkCore.Design

dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 8.0.0
dotnet add package Microsoft.EntityFrameworkCore.Design --version 8.0.0
```

**❌ Erro relacionado à versão global do `dotnet-ef`**
```bash
dotnet tool uninstall --global dotnet-ef
dotnet tool install --global dotnet-ef --version 8.0.0
```

---

## 🔗 Relacionamentos entre Tabelas (EF Core 1:1, 1:N, N:N)

### 1. Resumo Rápido para a Prova

| Tipo | Quando usar | Exemplo | Onde fica a FK? |
| :--- | :--- | :--- | :--- |
| **1:1** (Um para Um) | Cada registro de A se relaciona com no máximo 1 de B, e vice-versa. | Usuário ↔ Perfil | Na tabela dependente (`Perfil.UsuarioId`). |
| **1:N** (Um para Muitos) | Um registro de A tem vários de B, mas cada B pertence a um A. | Cliente → Pedidos | No lado **muitos** (`Pedido.ClienteId`). |
| **N:N** (Muitos para Muitos) | Vários registros de A se relacionam com vários de B. | Aluno ↔ Disciplina | Na tabela de junção (com as duas FKs). |

- **PK (`Primary Key`):** Identifica unicamente um registro (ex: `Id`).
- **FK (`Foreign Key`):** Guarda a referência da PK de outra tabela (ex: `ClienteId`).
- **Navegação:** Propriedade C# para acessar o objeto relacionado (ex: `Pedido.Cliente` ou `List<Pedido> Pedidos`).

---

### 2. Relacionamento 1:1 (Um para Um)

```csharp
public class Usuario
{
    public int Id { get; set; }
    public string Nome { get; set; } = "";
    public Perfil? Perfil { get; set; } // Navegação
}

public class Perfil
{
    public int Id { get; set; }
    public string Bio { get; set; } = "";
    public int UsuarioId { get; set; } // FK (use int? se for opcional)
    public Usuario Usuario { get; set; } = null!; // Navegação
}
```

**Configuração no `OnModelCreating` (Fluent API):**
```csharp
modelBuilder.Entity<Usuario>()
    .HasOne(u => u.Perfil)
    .WithOne(p => p.Usuario)
    .HasForeignKey<Perfil>(p => p.UsuarioId);
```

---

### 3. Relacionamento 1:N (Um para Muitos)

```csharp
public class Cliente
{
    public int Id { get; set; }
    public string Nome { get; set; } = "";
    public List<Pedido> Pedidos { get; set; } = new(); // Navegação de coleção
}

public class Pedido
{
    public int Id { get; set; }
    public DateTime Data { get; set; } = DateTime.Now;
    public int ClienteId { get; set; } // FK fica no lado MUITOS
    public Cliente Cliente { get; set; } = null!; // Navegação
}
```

**Configuração no `OnModelCreating` (Fluent API):**
```csharp
modelBuilder.Entity<Cliente>()
    .HasMany(c => c.Pedidos)
    .WithOne(p => p.Cliente)
    .HasForeignKey(p => p.ClienteId);
```

**Cadastro usando a FK:**
```csharp
var pedido = new Pedido { ClienteId = 1, Data = DateTime.Now };
context.Pedidos.Add(pedido);
context.SaveChanges();
```

---

### 4. Relacionamento N:N (Muitos para Muitos)

#### Opção A: Entidade de Junção Explícita (Use quando houver dados extras, como `Nota` ou `DataMatricula`)

```csharp
public class Aluno
{
    public int Id { get; set; }
    public string Nome { get; set; } = "";
    public List<AlunoDisciplina> Matriculas { get; set; } = new();
}

public class Disciplina
{
    public int Id { get; set; }
    public string Nome { get; set; } = "";
    public List<AlunoDisciplina> Matriculas { get; set; } = new();
}

public class AlunoDisciplina
{
    public int AlunoId { get; set; }      // FK 1
    public int DisciplinaId { get; set; } // FK 2
    public DateTime DataMatricula { get; set; } = DateTime.Now; // Dado próprio
    public decimal? Nota { get; set; }                          // Dado próprio

    public Aluno Aluno { get; set; } = null!;
    public Disciplina Disciplina { get; set; } = null!;
}
```

**Configuração da Chave Composta no `OnModelCreating`:**
```csharp
modelBuilder.Entity<AlunoDisciplina>()
    .HasKey(ad => new { ad.AlunoId, ad.DisciplinaId });

modelBuilder.Entity<AlunoDisciplina>()
    .HasOne(ad => ad.Aluno)
    .WithMany(a => a.Matriculas)
    .HasForeignKey(ad => ad.AlunoId);

modelBuilder.Entity<AlunoDisciplina>()
    .HasOne(ad => ad.Disciplina)
    .WithMany(d => d.Matriculas)
    .HasForeignKey(ad => ad.DisciplinaId);
```

#### Opção B: N:N Direto (Sem dados próprios na relação)

```csharp
public class Aluno
{
    public int Id { get; set; }
    public string Nome { get; set; } = "";
    public List<Disciplina> Disciplinas { get; set; } = new();
}

public class Disciplina
{
    public int Id { get; set; }
    public string Nome { get; set; } = "";
    public List<Aluno> Alunos { get; set; } = new();
}
```

---

### 5. Consultando Dados Relacionados (`Include` e `ThenInclude`)

> ⚠️ Lembre-se de importar `using Microsoft.EntityFrameworkCore;` no topo do arquivo!

```csharp
// 1:N -> Buscar clientes já trazendo seus pedidos
var clientes = context.Clientes
    .Include(c => c.Pedidos)
    .ToList();

// 1:N -> Buscar um pedido específico e os dados do seu cliente
var pedido = context.Pedidos
    .Include(p => p.Cliente)
    .FirstOrDefault(p => p.Id == 1);

// N:N -> Buscar alunos, suas matrículas e os dados de cada disciplina
var alunos = context.Alunos
    .Include(a => a.Matriculas)
        .ThenInclude(m => m.Disciplina)
    .ToList();
```

---

### 6. Checklist de Erros Comuns em Relacionamentos na Prova

1. **FK no lado errado:** Em 1:N, a FK sempre fica no lado **muitos**.
2. **Esquecer `Include()`:** Sem `Include`, as propriedades de navegação vêm `null` ou vazias na consulta.
3. **Esquecer `using Microsoft.EntityFrameworkCore;`:** Necessário para usar `.Include()` e `.ThenInclude()`.
4. **Esquecer a chave composta no N:N explícito:** `HasKey(x => new { x.AlunoId, x.DisciplinaId })`.
5. **Tentar cadastrar FK de registro inexistente:** O ID referenciado precisa existir antes no banco.
6. **Esquecer a Migration:** Alterou o `OnModelCreating` ou uma `Model`? Rode `migrations add` e `database update`.

---

## ⚛️ Frontend: Setup e Organização (React + TS)

### 1. Comandos Básicos

```bash
npx create-react-app my-app --template typescript   # Cria o projeto
para criar o projeto usar o manualErro.md
cd my-app                                           # Entra na pasta
npm i                                               # Instala dependências (se baixado)
npm i axios                                         # Instala o Axios para requisições HTTP
npm start                                           # Roda o projeto
```

### 2. Limpeza de Pastas (Padrão da Aula)

Apague os arquivos desnecessários gerados pelo template e deixe apenas:
- **Pasta `src/`:** `App.tsx`, `index.tsx`, `react-app-env.d.ts` (e seus novos componentes/models).
- **Pasta `public/`:** apenas `index.html`.

### 💡 Conceitos Importantes
- **TypeScript vs JavaScript:** No JS, uma variável `let` pode mudar de tipo (receber texto e depois número). No TS, as variáveis possuem **tipagem fixa/estática** (ex: `nome: string`, `preco: number`), o que evita erros antes mesmo de rodar o código.
- **Requisições HTTP:** Na aula foi visto o `fetch` nativo, mas o professor utilizará o **Axios** (`axios.get(...)`, `axios.post(...)`) para conectar o React na API .NET.

---

## 💻 Códigos Base do Frontend (Cola Rápida)

### 1. `index.tsx` (Ponto de entrada)

```tsx
import React from 'react';
import App from './App';
import { createRoot } from 'react-dom/client';

const container = document.getElementById("root");

if (!container) {
  throw new Error("Não foi possível encontrar o elemento 'root' no HTML.");
}

// Dica: Ctrl + ; comenta/descomenta linhas no VS Code
const root = createRoot(container);  

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### 2. `App.tsx` (Regras de ouro dos Componentes React)

```tsx
import React from "react";
import ComponenteModelo from "./ComponenteModelo";

// REGRAS DE UM COMPONENTE REACT:
// 1 - SEMPRE começa com letra Maiúscula (PascalCase)
// 2 - DEVE ser uma função do JS/TS
// 3 - DEVE retornar apenas UM elemento HTML pai (ex: uma <div> ou <>...</>)
function App() {
  return (
    <div>
      <h1>Projeto base em React com TypeScript</h1>
      <ComponenteModelo />
    </div>
  );
}

// 4 - OBRIGATORIAMENTE deve ser exportado
export default App;
```

### 3. `ComponenteModelo.tsx` (Estrutura básica)

```tsx
function ComponenteModelo() {
  return (
    <div>
      <h1>Componente em React com TypeScript</h1>
      <h2>Produtos:</h2>
      <ul>
        <li>Notebook Dell Inspiron</li>
        <li>Smartphone Samsung Galaxy</li>
        <li>Fone de Ouvido Bluetooth</li>
        <li>Teclado Mecânico RGB</li>
        <li>Mouse Sem Fio</li>
      </ul>
    </div>
  );
}

export default ComponenteModelo;
```

### 4. `ListarProduto.tsx` (`useEffect` + Requisição HTTP)

```tsx
import { useEffect } from "react";

function ListarProduto() {
  // useEffect executa o código assim que o componente é aberto/carregado na tela
  useEffect(() => {
    // Exemplo com fetch (pode ser substituído por axios.get("URL"))
    fetch("https://viacep.com.br/ws/01001000/json/")
      .then((resposta) => resposta.json())
      .then((dados) => {
        console.log("Resposta da API:", dados);
        console.log("Localidade:", dados.localidade);
      })
      .catch((erro) => {
        console.error("Erro ao consultar API:", erro);
      });
  }, []); // Array vazio [] garante que rode apenas uma vez ao abrir

  return (
    <div>
      {/* Dica para imprimir na tela: usar o hook useState para guardar os dados */}
    </div>
  );
}

export default ListarProduto;
```

---

## 📚 Links Úteis e Checklist Pré-Prova

- **Material Notion (Conexão C# com Banco de Dados):** [Acessar Notion](https://careful-bite-81a.a.notion.site/C-Conex-o-da-Aplica-o-com-Banco-de-Dados-f943286c79b58278929281352f483d19)
- **Prova A1 2025 (Referência):** [Acessar Notion da Prova](https://careful-bite-81a.a.notion.site/2025-01-Desenvolvimento-Web-Avan-ado-Prova-A1-5-0-pontos-2143286c79b580f3bec2f61bc5dd6903)

### 📌 Espaço reservado para revisar antes da prova:
- [ ] Adicionar link do repositório base da prova aqui.
- [ ] Revisar busca com múltiplos parâmetros na URL (Query Strings / Route Params no Minimal API).
- [ ] Revisar como renderizar listas na tela usando `useState` + `.map()` no React.
- [ ] Revisar configuração de **CORS** no `Program.cs` do .NET.
