// varios autores e varios livro
import type { AutorLivro } from './AutorLivro';

export interface Autor {
    autorId: number;
    nome: string;

    // Tabela intermediária
    autoresLivros?: AutorLivro[];
}
