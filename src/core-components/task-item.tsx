import React from "react";
import Card from "../components/card";
import Text from "../components/text";
import ButtonIcon from "../components/button-icon";
import CheckIcon from "../assets/Check.svg?react";
import EditIcon from "../assets/Edit.svg?react";
import TrashIcon from "../assets/Trash.svg?react";
import InputText from "../components/input-text";
import ReturnIcon from "../assets/return.svg?react"
import type { Task } from "../models/task";
import useTask from "../hooks/use-task";
import { type IsChecked } from "../models/task";

interface TaskItemProps {
  className?: string;
  task: Task;
  isChecked?: IsChecked;
  Check: boolean
}

export default function TaskItem({ className, task }: TaskItemProps) {
    const [isEditing, setIsEditing] = React.useState(task.state === "creating")
    const [taskTitle, setTaskTitle] = React.useState(task.title || "")
    const {check, updateTask, updateTaskChecked, updateTaskPending, deletTask} = useTask({ task });
    

    function handleEditTask() {
      setIsEditing(true)
    }

    function handleSaveTask(e: React.SyntheticEvent<HTMLFormElement>) {
      e.preventDefault();

      updateTask(task.id, {title: taskTitle})

      setIsEditing(false);
    }

    return (
    <Card size="cardTask">
        {!isEditing ? (
          <div className={`flex items-center gap-3 min-w-0 ${className ?? ""}`}>
            {check ?
              <ButtonIcon
                onClick={() => updateTaskChecked(task.id)} 
                value={task.concluded?.toString()} 
                checked={task.concluded} 
                icon={CheckIcon} 
                />
                :
              <ButtonIcon 
                onClick={() => updateTaskPending(task.id)} 
                value={task.concluded?.toString()} 
                checked={task.concluded} 
                variant={"quaternary"}
                icon={ReturnIcon} 
              />
              }
              <Text size="secondary" className="flex-1 truncate min-w-0"
              >
              {task.title}
              </Text>
            <div className="ml-auto flex gap-1 shrink-0">
                {check && (
                <ButtonIcon 
                onClick={handleEditTask} 
                icon={EditIcon} 
                variant={"tertiary"} 
                />)} 
                <ButtonIcon 
                icon={TrashIcon} 
                onClick={() => deletTask(task.id)} 
                />
            </div>
          </div>
         ) : (
          <form onSubmit={handleSaveTask} className={`flex items-center gap-3 ${className ?? ""}`}>
            <InputText 
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            required
            autoFocus
            className="w-40 lg:flex-1"
            />
            <div className="ml-auto flex gap-2 shrink-0">
                <ButtonIcon
                type="button"
                icon={TrashIcon} 
                onClick={() => deletTask(task.id)}
                />
                <ButtonIcon type="submit" icon={CheckIcon} />
            </div>
          </form>
        )}
    </Card>
    )
}