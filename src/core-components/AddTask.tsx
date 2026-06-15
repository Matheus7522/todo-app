import ButtonIcon from "../components/button-icon"
import InputText from "../components/input-text"
import PlusIcon from "../assets/Plus.svg?react" 

export default function AddTask() {
    return (
        <div className="flex items-center mb-18">
          <InputText placeholder="🔎 Search for a task" size={"secondary"} className="w-full mr-3 placeholder:text-grey" />
          <ButtonIcon icon={PlusIcon} variant={"secondary"} className="ml-auto" />
        </div>
    )
}