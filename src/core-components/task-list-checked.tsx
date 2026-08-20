import useTask from "../hooks/use-task";
import TaskItem from "./task-item";


export default function TaskListChecked() {
    const {checkedTasks, check} = useTask();

    return (
        <section>
            {checkedTasks
                .filter((task) => task.checked === "checked")
                .map((task) => (
                    <TaskItem key={task.id} task={task} Check={check} className="text-green line-through" />
            ))
            }
        </section>
    )
}