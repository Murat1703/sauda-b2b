import { CloseIcon } from '@/components/shared/ui/icons'
import cls from './SuccessModal.module.css'
import CheckFiledIcon from '@/components/shared/ui/icons/CheckFilledIcon'
import Title from '@/components/shared/ui/Title'

type Props = {
    phone:string
}
export default function SuccessModal({phone}:Props){
    return(
        <div className={cls.modalWrapper}>
            <div className={cls.modalInner}>
                <div className={cls.title}>
                    <button>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.content}>
                    <div className={cls.icon}>
                        <CheckFiledIcon />
                    </div>
                    <Title as='h3' size='md'>Сотрудник добавлен</Title>
                    <span>
                        На номер {phone} в приложение WhatsApp отправлена ссылка на сервис и инструкции для авторизации.
                    </span>
                </div>
                <div className={cls.footer}>
                    <button>Закрыть окно</button>
                </div>
            </div>
        </div>
    )
}