import Categoria from "./Categoria";

interface Tarefa {
    tarefaId?: string,
    titulo: string,
    descricao: string,
    criadoEm?: string,
    status?: string,
    categoria: Categoria,
    categoriaId: string
}

export default Tarefa;