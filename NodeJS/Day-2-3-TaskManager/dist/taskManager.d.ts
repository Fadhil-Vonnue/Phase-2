export declare function readFromFile(filepath?: string): Promise<Task[] | undefined>;
export declare function writeToFile(data: Record<string, Task[] | undefined>, filepath?: string, option?: string): Promise<void>;
export declare function addTask(jsonData: Task): Promise<void>;
export declare function updateTask(jsonData: Task): Promise<false | undefined>;
export declare function listTasks(id?: number): Promise<Task[] | undefined>;
export declare function completeTask(id: number): Promise<false | undefined>;
export declare function deleteTask(id: number): Promise<false | undefined>;
export declare function filterTasks(): Promise<void>;
export type Task = {
    id?: number;
    status?: "Pending" | "Completed";
    description: string;
};
