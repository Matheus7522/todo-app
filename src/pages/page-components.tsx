import Text from "../components/text";
import BiggerCard from "../components/bigger-card";
import ButtonIcon from "../components/button-icon";
import Card from "../components/card";
import Container from "../components/container";
import InputText from "../components/input-text";
import TrashIcon from "../assets/Trash.svg?react";
import PlusIcon from "../assets/Plus.svg?react";
import CheckIcon from "../assets/Check.svg?react";
import EditIcon from "../assets/Edit.svg?react"


export default function PageComponents() {
    return (
    <Container>
    <div className="min-h-screen flex flex-col gap-8">
      <div>
        <Text className="text-purple">Olá mundo</Text>
      </div>

      <div className="flex flex-col gap-3">
        <ButtonIcon icon={TrashIcon} />
        <ButtonIcon variant="secondary" icon={PlusIcon} />
        <ButtonIcon icon={CheckIcon} />
        <ButtonIcon icon={EditIcon} />
      </div>

      <div>
        <InputText className="text-purple" />
      </div>

      <div>
          <Card size="primary">To study React fundamentals</Card>
      </div>

      <div>
        <BiggerCard size="none"></BiggerCard>
      </div>
    </div>
    </Container>
  )
}