import { useEffect, useState } from 'react';
import Tarefa from '../models/Tarefa';

function AlterarTarefa() {
    const [tarefas, setTarefas] = useState<Tarefa[]>([]);

    useEffect(() => {
        fetch("http://localhost:5104/api/tarefas/listar")
        .then(resp => {
            return resp.json();
        })
        .then(respTarefas => {
            setTarefas(respTarefas);
        });
    });

    function enviar(e: any, id: any) {
        fetch("http://localhost:5104/api/tarefas/alterar/"+id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
        })
        .then(resp => {
            return resp.json();
        })
        .then(respTarefa => {
            console.log(respTarefa);
        });
        return 1;
    }

    return (
        <div>
            <table>
                <thead>
                    <th>
                        <td>#</td>
                        <td>Titulo</td>
                        <td>Status Atual</td>
                        <td>Ação</td>
                    </th>
                </thead>
                <tbody>
                    {tarefas.map((t) => (
                        <tr>
                            <td>{t.tarefaId}</td>
                            <td>{t.titulo}</td>
                            <td>{t.status}</td>
                            <td>
                                <button type='submit' onClick={(e) => enviar(e, t.tarefaId)}>
                                    Alterar Status
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}


export default AlterarTarefa;