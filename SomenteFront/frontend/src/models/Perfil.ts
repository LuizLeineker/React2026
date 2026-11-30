// 1 para 1, 1 perfil para um user
import type { User } from './User';

export interface Perfil {
    perfilId: number;
    nomeCompleto: string;
    bio?: string;

    // FK do User
    userId: number;

    // Navegação
    user?: User;
}
