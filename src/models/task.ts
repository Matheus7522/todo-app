export const TASKS_KEY = "tasks";

export type TaskState = "creating" | "created";

export type IsChecked = "checked" | "pending"


export interface Task {
    id: string;
    title: string;
    concluded?: boolean;
    state?: TaskState;
    checked?: IsChecked;
}