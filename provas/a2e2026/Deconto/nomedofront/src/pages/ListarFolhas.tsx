
import React, { useEffect, useState } from "react";
import api from "../services/api";
import { FolhaPagamento } from "../models/FolhaPagamento";

function ListarFolhas() {
    const [folhas, setFolhas] = useState<FolhaPagamento[]>([]);
    const [mensagem, setMensagem] = useState("");

    useEffect(() => {
        async function listar() {
            try {
                const response = await api.get("/api/folha/listar");
                setFolhas(response.data);
            } catch (error: any) {
                setMensagem(error.response?.data || "Erro ao listar folhas.");
            }
        }

        listar();
    }, []);

    return (
        <div>
            <h1>Folhas cadastradas</h1>

            {mensagem && <p>{mensagem}</p>}

            <table border={1}>
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>CPF</th>
                        <th>Mês</th>
                        <th>Ano</th>
                        <th>Salário Bruto</th>
                        <th>IR</th>
                        <th>INSS</th>
                        <th>FGTS</th>
                        <th>Salário Líquido</th>
                    </tr>
                </thead>

                <tbody>
                    {folhas.map(folha => (
                        <tr key={folha.id}>
                            <td>{folha.nome}</td>
                            <td>{folha.cpf}</td>
                            <td>{folha.mes}</td>
                            <td>{folha.ano}</td>
                            <td>{folha.salarioBruto.toFixed(2)}</td>
                            <td>{folha.impostoRenda.toFixed(2)}</td>
                            <td>{folha.inss.toFixed(2)}</td>
                            <td>{folha.fgts.toFixed(2)}</td>
                            <td>{folha.salarioLiquido.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListarFolhas;
