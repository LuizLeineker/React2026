import { useEffect } from "react";
// desafio printar na tela principal o via CEP, dica procurar statos dentro do react, eu acho que é useState nao tenho certeza
function ListarProduto() {

    // SOBRE O USE STATE vc cria um conts [get variavel + setvariavel = exemplo: produto setProduto Use State]
    //
    // copiar do listar produtos do professor no ultimo repo

    //user effect é usado para exucutar qualquer coidado no momento em que o componente estiver sendo aberto
    useEffect(() => {
        // fetch mais da para usar o axios para requisição
        fetch("https://viacep.com.br/ws/01001000/json/")
        .then((resposta) => resposta.json())
        .then((dados) => {
            console.log("Resposta da API ViaCEP:", dados);
            console.log("local: ", dados.localidade);
        })
        .catch((erro) => {
            console.error("Erro ao consultar o ViaCEP:", erro);
        });

        console.log("código ok, rodando listaem de produto no console");
    }, []);
    

    return (
    <div>
        
    </div>
    );
}

export default ListarProduto; 