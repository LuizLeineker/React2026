// 1 para 1, 1 perfil para um user
import { Task } from './Task';
import { Label } from './Label';
import { Perfil } from './Perfil';

export interface User {
    userId: number;
    username: string;
    email: string;
    password: string;

    // 1:1
    perfil?: Perfil;

    // 1:N
    tasks?: Task[];
    labels?: Label[];
}
