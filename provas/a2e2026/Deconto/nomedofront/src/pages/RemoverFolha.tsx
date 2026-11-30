
import React, { useState } from "react";
import api from "../services/api";

function RemoverFolha() {
    const [cpf, setCpf] = useState("");
    const [mes, setMes] = useState(1);
    const [ano, setAno] = useState(2026);

    async function remover(e: React.FormEvent) {
        e.preventDefault();

        if (!window.confirm("Deseja realmente remover esta folha?")) {
            return;
        }

        try {
            const response = await api.delete(
                `/api/folha/remover/${cpf}/${mes}/${ano}`
            );

            alert("Folha removida com sucesso!");

            console.log(response.data);
        } catch (error: any) {
            alert(error.response?.data || "Erro ao remover folha.");
        }
    }

    return (
        <div>
            <h1>Remover folha</h1>

            <form onSubmit={remover}>
                <div>
                    <label>CPF:</label>
                    <input
                        value={cpf}
                        onChange={e => setCpf(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Mês:</label>
                    <input
                        type="number"
                        min="1"
                        max="12"
                        value={mes}
                        onChange={e => setMes(Number(e.target.value))}
                        required
                    />
                </div>

                <div>
                    <label>Ano:</label>
                    <input
                        type="number"
                        min="2000"
                        value={ano}
                        onChange={e => setAno(Number(e.target.value))}
                        required
                    />
                </div>

                <button type="submit">Remover</button>
            </form>
        </div>
    );
}

export default RemoverFolha;
