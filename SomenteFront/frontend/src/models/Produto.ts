//1 para muitos, 1 categoria para varios produtos
import type { Categoria } from './Categoria';

export interface Produto {
    id: string;
    nome: string;
    valor: number;
    criadoEm: string;

    // FK da Categoria
    categoriaId: number;

    // Navegação
    categoria?: Categoria;
}
