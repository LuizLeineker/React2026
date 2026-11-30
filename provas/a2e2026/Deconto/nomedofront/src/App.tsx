
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import CadastrarFolha from "./pages/CadastrarFolha";
import ListarFolhas from "./pages/ListarFolhas";
import BuscarFolha from "./pages/BuscarFolha";
import RemoverFolha from "./pages/RemoverFolha";
import TotalLiquido from "./pages/TotalLiquido";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/folha/cadastrar" element={<CadastrarFolha />} />
                <Route path="/folha/listar" element={<ListarFolhas />} />
                <Route path="/folha/buscar" element={<BuscarFolha />} />
                <Route path="/folha/remover" element={<RemoverFolha />} />
                <Route path="/folha/total-liquido" element={<TotalLiquido />} />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
