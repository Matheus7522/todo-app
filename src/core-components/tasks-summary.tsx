import Text from "../components/text"

interface TaskSummary {
    children: React.ReactNode ;
}

export default function TaskSummary({children}: TaskSummary) {
    return <>
        <div>
            <Text size="secondary">{children}</Text>
        </div>
    </>
}