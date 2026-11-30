
import React, { useState } from "react";
import api from "../services/api";
import { FolhaPagamento } from "../models/FolhaPagamento";

function BuscarFolha() {
    const [cpf, setCpf] = useState("");
    const [mes, setMes] = useState(1);
    const [ano, setAno] = useState(2026);
    const [folha, setFolha] = useState<FolhaPagamento | null>(null);
    const [mensagem, setMensagem] = useState("");

    async function buscar(e: React.FormEvent) {
        e.preventDefault();
        setFolha(null);
        setMensagem("");

        try {
            const response = await api.get(
                `/api/folha/buscar/${cpf}/${mes}/${ano}`
            );

            setFolha(response.data);
        } catch (error: any) {
            setMensagem(error.response?.data || "Folha não encontrada.");
        }
    }

    return (
        <div>
            <h1>Buscar folha</h1>

            <form onSubmit={buscar}>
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

                <button type="submit">Buscar</button>
            </form>

            {mensagem && <p>{mensagem}</p>}

            {folha && (
                <div>
                    <h2>Resultado</h2>

                    <p>Nome: {folha.nome}</p>
                    <p>CPF: {folha.cpf}</p>
                    <p>Mês: {folha.mes}</p>
                    <p>Ano: {folha.ano}</p>
                    <p>Horas: {folha.horasTrabalhadas}</p>
                    <p>Valor hora: R$ {folha.valorHora.toFixed(2)}</p>
                    <p>Salário bruto: R$ {folha.salarioBruto.toFixed(2)}</p>
                    <p>IR: R$ {folha.impostoRenda.toFixed(2)}</p>
                    <p>INSS: R$ {folha.inss.toFixed(2)}</p>
                    <p>FGTS: R$ {folha.fgts.toFixed(2)}</p>
                    <p>Salário líquido: R$ {folha.salarioLiquido.toFixed(2)}</p>
                </div>
            )}
        </div>
    );
}

export default BuscarFolha;
