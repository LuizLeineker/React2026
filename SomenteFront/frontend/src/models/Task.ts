
import { Label } from './Label';

export interface Task {
    taskId: number;
    name: string;
    description?: string;
    isCompleted: boolean;
    createdAt: string;
    dueDate?: string;

    // FK do User
    userId: number;

    // FK da Label
    labelId?: number | null;

    // Navegação
    label?: Label | null;
}
