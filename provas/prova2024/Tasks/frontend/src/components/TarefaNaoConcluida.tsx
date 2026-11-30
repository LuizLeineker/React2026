import { useEffect, useState } from 'react';
import Tarefa from '../models/Tarefa';

function TarefaNaoConcluida() {
    const [tarefas, setTarefas] = useState<Tarefa[]>([]);

    useEffect(() => {
        fetch("http://localhost:5104/api/tarefas/naoconcluidas")
        .then(resp => {
            return resp.json();
        })
        .then(respTarefas => {
            setTarefas(respTarefas);
        });
    })

    return (
        <div>
            <table>
                <thead>
                    <th>
                        <td>#</td>
                        <td>Titulo</td>
                        <td>Descricao</td>
                        <td>Status</td>
                        <td>Categoria</td>
                        <td>Criado Em</td>
                    </th>
                </thead>
                <tbody>
                    {tarefas.map((t) => (
                        <tr>
                            <td>{t.tarefaId}</td>
                            <td>{t.titulo}</td>
                            <td>{t.descricao}</td>
                            <td>{t.status}</td>
                            <td>{t.categoria.nome}</td>
                            <td>{t.criadoEm}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TarefaNaoConcluida;