import useTask from "../hooks/use-task"
import TaskItem from "./task-item";


export default function TaskListPending() {
    const {pendingTasks, check} = useTask();

    return (
        <section>
            {pendingTasks
                .filter((task) => task.checked === "pending")
                .map((task) => (
                    <TaskItem key={task.id} task={task} Check={check} />
            ))
            }
        </section>
    )
}