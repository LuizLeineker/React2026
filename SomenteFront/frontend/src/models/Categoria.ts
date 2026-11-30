//1 para muitos, 1 categoria para varios produtos
import type { Produto } from './Produto';

export interface Categoria {
    categoriaId: number;
    nome: string;

    // 1:N
    produtos?: Produto[];
}
