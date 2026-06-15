import BiggerCard from "../components/bigger-card";
import Container from "../components/container";
import AddTask from "../core-components/AddTask";
import TaskItem from "../core-components/task-item";


export default function PageHome() {
    return (
    <Container>
        <BiggerCard size={"primary"}>
            <AddTask />
            <p className="mb-4">Tasks to do - 4</p>
            <TaskItem />
        </BiggerCard>
    </Container>
    )
}