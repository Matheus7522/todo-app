import InputText from "../components/input-text"

export default function SearchTask() {
    return (
        <div className="flex items-center mb-14">
          <InputText placeholder="🔎 Search for a task" size={"secondary"} className="w-full placeholder:text-grey" />
        </div>
    )
}