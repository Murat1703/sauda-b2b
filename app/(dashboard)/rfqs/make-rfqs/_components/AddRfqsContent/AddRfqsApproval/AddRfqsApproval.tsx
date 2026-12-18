import Title from "@/components/shared/ui/Title";
import AddRfqsItem from "../AddRfqsItem";
import { User } from "@/stores/useAuthStore";
import cls from './AddRfqsApproval.module.css'
import { OutLineGreenIcon } from "@/components/shared/ui/icons";

type Props = {
    user: User | null
}
export default function AddRfqsApproval({user}:Props){

    console.log(user)

    const canPublishDirectly =
        user?.permissions?.includes('rfq.publish_direct') ?? false;

    return (
    <AddRfqsItem>
        <Title as="h3" size="md">
            Процесс согласования
        </Title>
        {canPublishDirectly && 
            <div className={cls.publish}>
                <OutLineGreenIcon />
                <span>Заявка будет сразу опубликована, без необходимости согласования третьими лицами.</span>
            </div>
        }
    </AddRfqsItem>
    )
}