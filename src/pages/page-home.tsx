import Card from "../components/card";
import Container from "../components/container";
import AddTask from "../core-components/add-task"; 
import SearchTask from "../core-components/search-Task";
import TaskListChecked from "../core-components/task-list-checked";
import TaskListPending from "../core-components/task-list-pending";
import TaskSummary from "../core-components/tasks-summary";
import useTask from "../hooks/use-task";

export default function PageHome()  {
    const {pendingCount, checkedCount} = useTask();

    return (
    <Container>
        <Card size={"card"} className="flex flex-col">
            <SearchTask />
            <div className="flex flex-row">
                <div className="text-white">
                    <TaskSummary>Tasks to do - {pendingCount}</TaskSummary>
                </div>
                <div className="ml-auto text-white">
                    <AddTask />
                </div>
            </div>
            
            <div className="lg:h-[320px] h-[320px] lg:w-[450px] lg:mt-4 overflow-y-auto overflow-x-hidden min-h-0 scroll-thin scrollbar-thumb-purple-600 scrollbar-track-transparent custom-scroll">
                <TaskListPending />
            </div>

            <div className="text-white mt-2">
                <TaskSummary>Done - {checkedCount}</TaskSummary>
            </div>

            <div className="lg:h-[200px] h-[180px] lg:w-[450px] min-h-0 lg:mt-5 overflow-auto overflow-y-auto overflow-x-hidden min-h-0 scroll-thin scrollbar-thumb-purple-600 scrollbar-track-transparent custom-scroll">
                <TaskListChecked />
            </div>
        </Card>
    </Container>
    )
}