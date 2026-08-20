import useLocalStorage from "use-local-storage-state";
import { TASKS_KEY } from "../models/task";
import { type Task } from "../models/task";

interface UseTaskProps {
    task?: Task
}

export default function useTask({task}: UseTaskProps = {}) {
    const [tasks, setTasks] = useLocalStorage<Task[]>(TASKS_KEY, {
        defaultValue: [],
    });

    const currentTask = task ? tasks.find((t) => t.id === task.id) : undefined;
    const check = (currentTask?.checked ?? task?.checked) === "pending";

    const pendingTasks = tasks.filter((t) => t.checked === "pending")
    const checkedTasks = tasks.filter((t) => t.checked === "checked")

    function prepareTask() {
        setTasks(prev => [...prev, { 
            id: Math.random().toString(36).substring(2, 9),
            title: "", 
            state: "creating",
            checked: "pending",
        }]);
    }

    function updateTask(id: string, payload: {title: Task["title"]}) {
    setTasks(prev => prev.map((t) => t.id === id ? { ...t, state: "created", ...payload } : t))
    }

    function updateTaskStatus(id: string, concluded: boolean) {
    setTasks(prev => prev.map((t) => t.id === id ? {...t, concluded} : t))
    }

    function updateTaskChecked(id: string) {
        setTasks(prev => prev.map((t) => t.id === id ? {...t, checked: "checked"} : t))
    }

    function updateTaskPending(id: string) {
        setTasks(prev => prev.map((t) => t.id === id ? {...t, checked: "pending"} : t))
    }

    function deletTask(id: string) {
        setTasks(prev => prev.filter((t) => t.id !== id))
    }

    return {
        prepareTask,
        updateTask,
        updateTaskStatus,
        updateTaskChecked,
        updateTaskPending,
        deletTask,
        tasks,
        check,
        pendingTasks,
        checkedTasks,
        pendingCount: pendingTasks.length,
        checkedCount: checkedTasks.length,
    }
}