// varios autores e varios livro
import type { AutorLivro } from './AutorLivro';

export interface Livro {
    livroId: number;
    titulo: string;
    ano: number;

    // Tabela intermediária
    autoresLivros?: AutorLivro[];
}
