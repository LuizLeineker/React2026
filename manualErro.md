# 🛠️ Guia de Emergência — Criação de Projeto React (CRA + TypeScript)

Guia rápido para contornar erros do `create-react-app` no Windows (PowerShell) e criar o projeto com estrutura 100% oficial na hora da prova.

---

## 1. Erro: `Cannot find module '... \npm\bin\npm-cli.js'` ou `npm-prefix.js`

* **Quando acontece:** Ao rodar `npx create-react-app frontend --template typescript`, a instalação trava no meio e apaga a pasta do projeto.
* **Causa:** A versão **`create-react-app@5.1.0`** (e versões modernas do `npm 11+`) possui um bug interno no Windows que faz o instalador procurar o executável do `npm` dentro da pasta `node_modules` vazia do próprio projeto.

### ✅ Como resolver (Plano A — Limpar cache e tentar versão estável `5.0.1`):
1. Apague a pasta do projeto (se tiver sobrado) e limpe o cache oculto do `npx`/`npm`:
   ```powershell
   Remove-Item -Recurse -Force "$env:LOCALAPPDATA\npm-cache" -ErrorAction SilentlyContinue
   Remove-Item -Recurse -Force "$env:APPDATA\npm-cache" -ErrorAction SilentlyContinue
   mkdir "$env:APPDATA\npm" -Force
   ```
2. Tente criar fixando a versão `5.0.1` (se o CRA bloquear exigindo a `5.1.0`, pule direto para o **Plano B** abaixo):
   ```powershell
   npx --yes --package=create-react-app@5.0.1 create-react-app frontend --template typescript
   ```

---

## 2. Plano B Garantido: Criar a estrutura oficial manualmente (100% idêntica à do professor)

O `create-react-app` é apenas um script que gera pastas e arquivos padrão usando o motor `react-scripts`. Criando manualmente pelos passos abaixo, a arquitetura, dependências e scripts ficam **idênticos byte a byte** ao template oficial.

> ⚠️ **Atenção ao colar no PowerShell:** Execute um bloco de cada vez (ou garanta que haja uma quebra de linha entre os comandos) para não juntar dois comandos na mesma linha.

### Passo 1: Criar pastas e o `package.json`
No terminal, dentro da pasta raiz do projeto, cole e execute:
```powershell
mkdir frontend; cd frontend; mkdir src, public

@"
{
  "name": "frontend",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "@testing-library/dom": "^10.4.0",
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.1.0",
    "@testing-library/user-event": "^13.2.1",
    "@types/jest": "^27.0.1",
    "@types/node": "^16.7.13",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-scripts": "5.0.1",
    "typescript": "^4.9.5",
    "web-vitals": "^2.1.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "browserslist": {
    "production": [">0.2%", "not dead", "not op_mini all"],
    "development": ["last 1 chrome version", "last 1 firefox version", "last 1 safari version"]
  }
}
"@ | Set-Content -Encoding UTF8 package.json
```

### Passo 2: Criar os arquivos base (`index.html`, `tsconfig.json`, `index.tsx`, `App.tsx` e `react-app-env.d.ts`)
Ainda dentro da pasta `frontend`, cole e execute:
```powershell
@"
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>React App</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>
"@ | Set-Content -Encoding UTF8 public\index.html

@"
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noFallthroughCasesInSwitch": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"]
}
"@ | Set-Content -Encoding UTF8 tsconfig.json

@"
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
"@ | Set-Content -Encoding UTF8 src\index.tsx

@"
import React from 'react';
import './App.css';

function App() {
  return (
    <div>
      <h1>React funcionando!</h1>
    </div>
  );
}

export default App;
"@ | Set-Content -Encoding UTF8 src\App.tsx

'/// <reference types="react-scripts" />' | Set-Content -Encoding UTF8 src\react-app-env.d.ts
```

### Passo 3: Criar arquivos complementares padrão (`.gitignore`, `index.css`, `App.css`)
Para deixar a estrutura de arquivos e o Git idênticos ao template completo:
```powershell
"" | Set-Content -Encoding UTF8 src\index.css
"" | Set-Content -Encoding UTF8 src\App.css

@"
/node_modules
/build
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local
npm-debug.log*
"@ | Set-Content -Encoding UTF8 .gitignore
```

### Passo 4: Instalar dependências, corrigir o `ajv` e rodar
Rode cada linha abaixo dentro da pasta `frontend`:
```powershell
npm install --legacy-peer-deps
npm install --save-dev ajv@^8.0.0 --legacy-peer-deps
npm start
```

---

## 3. Outros Erros Comuns (Cola Rápida)

| Erro no Terminal | Causa | Comando para Resolver |
| :--- | :--- | :--- |
| `Cannot find module 'ajv/dist/compile/codegen'` | Conflito interno de versão entre `ajv` e `react-scripts` ao rodar `npm start`. | `npm install --save-dev ajv@^8.0.0 --legacy-peer-deps` |
| `'react-scripts' não é reconhecido como um comando...` | A pasta `node_modules` não existe ou o `npm install` não rodou. | `npm install --legacy-peer-deps` |
| `ENOENT: no such file or directory, lstat '...\AppData\Roaming\npm'` | Pasta global do `npm` foi apagada na limpeza e precisa ser recriada. | `mkdir "$env:APPDATA\npm" -Force` |
| `Set-Content : Não é possível localizar um parâmetro posicional...` | Faltou quebra de linha ao colar comandos no PowerShell (`d.tsnpm install`). | Rodar os comandos separados linha por linha. |
| `ERESOLVE unable to resolve dependency tree` | Conflito de versão entre React 19 e pacotes antigos do CRA. | Adicionar `--legacy-peer-deps` no final de qualquer `npm install`. |
| Erro de tipo ao importar `.svg`, `.png` ou `.css` | Faltando o arquivo de referência do TypeScript na pasta `src`. | `'/// <reference types="react-scripts" />' \| Set-Content -Encoding UTF8 src\react-app-env.d.ts` |