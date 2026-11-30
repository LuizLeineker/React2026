
import React from "react";
import { Link } from "react-router-dom";

function Home() {
    return (
        <div>
            <h1>Folha de Pagamento</h1>

            <nav>
                <ul>
                    <li><Link to="/folha/cadastrar">Cadastrar folha</Link></li>
                    <li><Link to="/folha/listar">Listar folhas</Link></li>
                    <li><Link to="/folha/buscar">Buscar folha</Link></li>
                    <li><Link to="/folha/remover">Remover folha</Link></li>
                    <li><Link to="/folha/total-liquido">Total líquido</Link></li>
                </ul>
            </nav>
        </div>
    );
}

export default Home;
