import ButtonIcon from "../components/button-icon"
import PlusIcon from "../assets/Plus.svg?react"
import useTask from "../hooks/use-task";

export default function AddTask() {
    const {tasks, prepareTask} = useTask();

    function handleAddTask() {
        prepareTask();
    }

    return <>
            <div>
                <section>
                <ButtonIcon 
                onClick={handleAddTask} 
                icon={PlusIcon} 
                variant={"secondary"} 
                disabled={tasks.some((task) => task.state === "creating")}
                />
                </section>
            </div>
    </>
}