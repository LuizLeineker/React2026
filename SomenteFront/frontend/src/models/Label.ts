
import { Task } from './Task';

export interface Label {
    labelId: number;
    name: string;

    // FK do User
    userId: number;

    // 1:N
    tasks?: Task[];
}
