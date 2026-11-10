import React from "react";
import ComponenteModelo from "./ComponenteModelo";
//1 - Um componente SEMPRE deve começar com a primeira letra
//maiúscula
//2 - Todo componente DEVE ser uma função do JS
//3 - Todo deve retornar apenas UM elemento HTML
function App() {
return (
    <div>
    <h1>Projeto base em React com TypeScript</h1>
    <ComponenteModelo />
    </div>
);
}
//4 - OBRIGATORIAMENTE o componente DEVE ser exportado
export default App;