import { useState, useEffect } from "react";
import Tarefa from "../models/Tarefa";
import Categoria from "../models/Categoria";

function CriarTarefa() {
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [titulo, setTitulo] = useState("");
    const [descricao, setDescricao] = useState("");
    const [categoria, setCategoria] = useState("");


    useEffect(() => {
        fetch("http://localhost:5104/api/categoria/listar")
        .then((resp) => {
            return resp.json();
        })
        .then((respCategorias) => {
            setCategorias(respCategorias);
        });
    });

    function enviar(e: any) {
        e.preventDefault();

        const tarefa: Tarefa = {
            titulo: titulo,
            descricao: descricao,
            categoria: {},
            categoriaId: categoria,
        };

        fetch("http://localhost:5104/api/tarefas/cadastrar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(tarefa),
        })
        .then(resp => {
            return resp.json();
        })
        .then(respTarefa => {
            console.log(respTarefa);   
        });
    }

    return (
        <div>
            <form action="" method="post" onSubmit={enviar}>
                <label htmlFor="titulo">Titulo</label>
                <input type="text" id="titulo" onChange={(e) => setTitulo(e.target.value)}/>

                <br /><br />

                <label htmlFor="descricao">Descrição</label>
                <input type="text" id="descricao" onChange={(e) => setDescricao(e.target.value)}/>

                <br /><br />


                <label htmlFor="categoria">Categoria</label>
                <select name="" id="" onChange={(e) => setCategoria(e.target.value)}>
                    {categorias.map((c) => (
                        <option value={c.categoriaId}>{c.nome}</option>
                    ))}
                </select>

                <br /><br />

                <button type="submit">
                    Cadastrar
                </button>
            </form>
        </div>
    )

}

export default CriarTarefa;