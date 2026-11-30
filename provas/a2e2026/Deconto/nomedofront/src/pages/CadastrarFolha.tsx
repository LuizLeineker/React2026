
import React, { useState } from "react";
import api from "../services/api";
import { FolhaPagamento } from "../models/FolhaPagamento";

function CadastrarFolha() {
    const [nome, setNome] = useState("");
    const [cpf, setCpf] = useState("");
    const [mes, setMes] = useState(1);
    const [ano, setAno] = useState(2026);
    const [horasTrabalhadas, setHorasTrabalhadas] = useState(0);
    const [valorHora, setValorHora] = useState(0);

    async function cadastrar(e: React.FormEvent) {
        e.preventDefault();

        const folha: Partial<FolhaPagamento> = {
            nome,
            cpf,
            mes,
            ano,
            horasTrabalhadas,
            valorHora
        };

        try {
            const response = await api.post("/api/folha/cadastrar", folha);

            alert("Folha cadastrada com sucesso!");

            console.log(response.data);

            setNome("");
            setCpf("");
            setMes(1);
            setAno(2026);
            setHorasTrabalhadas(0);
            setValorHora(0);
        } catch (error: any) {
            alert(error.response?.data || "Erro ao cadastrar folha.");
        }
    }

    return (
        <div>
            <h1>Cadastrar Folha</h1>

            <form onSubmit={cadastrar}>
                <div>
                    <label>Nome:</label>
                    <input
                        type="text"
                        value={nome}
                        onChange={e => setNome(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>CPF:</label>
                    <input
                        type="text"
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

                <div>
                    <label>Horas trabalhadas:</label>
                    <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={horasTrabalhadas}
                        onChange={e => setHorasTrabalhadas(Number(e.target.value))}
                        required
                    />
                </div>

                <div>
                    <label>Valor da hora:</label>
                    <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={valorHora}
                        onChange={e => setValorHora(Number(e.target.value))}
                        required
                    />
                </div>

                <button type="submit">Cadastrar</button>
            </form>
        </div>
    );
}

export default CadastrarFolha;
