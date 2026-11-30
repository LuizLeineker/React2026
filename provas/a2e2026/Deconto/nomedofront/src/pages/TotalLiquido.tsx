
import React, { useState } from "react";
import api from "../services/api";

function TotalLiquido() {
    const [total, setTotal] = useState<number | null>(null);
    const [mensagem, setMensagem] = useState("");

    async function consultar() {
        setTotal(null);
        setMensagem("");

        try {
            const response = await api.get("/api/folha/total-liquido");

            setTotal(response.data.totalLiquido);
        } catch (error: any) {
            setMensagem(error.response?.data || "Erro ao consultar total.");
        }
    }

    return (
        <div>
            <h1>Total líquido das folhas</h1>

            <button onClick={consultar}>
                Consultar total
            </button>

            {mensagem && <p>{mensagem}</p>}

            {total !== null && (
                <h2>
                    Total: R$ {total.toLocaleString("pt-BR", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}
                </h2>
            )}
        </div>
    );
}

export default TotalLiquido;
