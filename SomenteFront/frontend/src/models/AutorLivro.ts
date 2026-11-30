// varios autores e varios livro
import type { Autor } from './Autor';
import type { Livro } from './Livro';

export interface AutorLivro {
    autorId: number;
    livroId: number;

    // Navegação
    autor?: Autor;
    livro?: Livro;
}
