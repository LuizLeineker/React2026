import React from 'react';
import ListarTarefa from "./components/ListarTarefas";
import CriarTarefa from './components/CriarTarefa';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AlterarTarefa from './components/AlterarTarefa';
import TarefaNaoConcluida from './components/TarefaNaoConcluida';
import TarefaConcluida from './components/TarefaConcluida';

function App() {
  return (
    <div>
      <BrowserRouter>
        <ul>
          <li>
            <Link to={"pages/tarefa/listar"}> Listar Tarefas </Link>
          </li>
          <li>
            <Link to={"pages/tarefa/cadastrar"}> Cadastrar Tarefa </Link>
          </li>
          <li>
            <Link to={"pages/tarefa/alterar"}> Alterar Tarefa </Link>
          </li>
          <li>
            <Link to={"pages/tarefa/naoconcluidas"}> Tarefas não concluidas </Link>
          </li>
          <li>
            <Link to={"pages/tarefa/concluidas"}> Tarefas concluidas </Link>
          </li>
        </ul>

        <hr />

        <Routes>
            <Route path='/pages/tarefa/listar' element={<ListarTarefa />}></Route>
            <Route path='/pages/tarefa/cadastrar' element={<CriarTarefa />}></Route>
            <Route path='/pages/tarefa/alterar' element={<AlterarTarefa />}></Route>
            <Route path='/pages/tarefa/naoconcluidas' element={<TarefaNaoConcluida />}></Route>
            <Route path='/pages/tarefa/concluidas' element={<TarefaConcluida />}></Route>
        </Routes>

        <hr />

        <footer>
          Luiz André C*
        </footer>
      </BrowserRouter>
    </div>
  );
}

export default App;
