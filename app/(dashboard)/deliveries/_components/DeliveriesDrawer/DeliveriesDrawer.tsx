import Drawer from "@/components/shared/ui/Drawer";
import cls from './DeliveriesDrawer.module.css'
import Title from "@/components/shared/ui/Title";
import { CloseIcon, CommentIcon, MoreIcon } from "@/components/shared/ui/icons";
import { useDeliveryItem } from "@/components/modules/hooks/useDeliveries";
import DeliveriesInfo from "../DeliveriesInfo";
import DeliveriesItems from "../DeliveriesItems";


type Props = {
    id:number, 
    onClose: ()=>void,
}
export default function DeliveriesDrawer({id, onClose}:Props){

    const {deliveryItem} = useDeliveryItem(id)

    if (deliveryItem.isLoading) return <span>Загрузка...</span>
    if (deliveryItem.isError) return <span>{deliveryItem.error.message}</span>
    if (!deliveryItem.data) return

    console.log(deliveryItem.data)

    return (
    <Drawer onClose={onClose}>
        <div className={cls.title}>
            <Title as="h3" size="lg">
                Поставка {deliveryItem.data.delivery.number} 
            </Title>
            <button onClick={onClose}>
                <CloseIcon />
            </button>
        </div>
        <div className={cls.content}>
            <DeliveriesInfo data={deliveryItem.data.delivery}/>
            <DeliveriesItems delivery={deliveryItem.data.delivery}/>
        </div>
        <div className={cls.drawerFooter}>
            <div className={cls.buttons}>
                <button>
                    <CommentIcon />
                    <span>Комментинровать</span>
                </button>
                <button>
                    <CommentIcon />
                    <span>Журнал событий</span>
                </button>
                <button>
                    <MoreIcon />
                </button>
            </div>
        </div>
    </Drawer>)
}