import React from "react";
import Card from "../components/card";
import Text from "../components/text";
import ButtonIcon from "../components/button-icon";
import CheckIcon from "../assets/Check.svg?react";
import EditIcon from "../assets/Edit.svg?react";
import TrashIcon from "../assets/Trash.svg?react";
import InputText from "../components/input-text";

export default function TaskItem() {
    const [isEditing, setIsEditing] = React.useState(false)

    return (
    <Card size="primary" className=" flex items-center gap-3">
        {!isEditing ? (
          <>
            <ButtonIcon icon={CheckIcon} />
            <Text>To study React fundamentals</Text>
            <div className="ml-auto flex gap-1">
                <ButtonIcon icon={EditIcon} variant={"tertiary"} />
                <ButtonIcon icon={TrashIcon} />
            </div>
          </>
         ) : (
          <>
            <InputText className="flex-1" />
            <div className="ml-auto flex gap-2">
                <ButtonIcon icon={TrashIcon} />
                <ButtonIcon icon={CheckIcon} />
            </div>
          </>
        )}
    </Card>
    )
}