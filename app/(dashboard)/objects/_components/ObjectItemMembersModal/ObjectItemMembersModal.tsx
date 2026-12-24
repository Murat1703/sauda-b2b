import Title from '@/components/shared/ui/Title'
import cls from './ObjectItemMembersModal.module.css'
import { ObjectItem } from '@/components/modules/types/objects.type'
import { useObjects } from '@/components/modules/hooks/useObjects'
import { CloseIcon, ShowMoreIcon } from '@/components/shared/ui/icons'
import { useMembers } from '@/components/modules/hooks/useMembers'

type props = {
    object: ObjectItem ,
    onClose: () =>void
}
export default function ObjectItemMembersModal({object,onClose}:props){
    // const {members} = useMembers(object?.id);
    const {members} = useMembers();
    console.log(members.data?.data)

    if (members.isError) return <span>Ошибка</span>
    if (members.isLoading) return <span>Загрузка...</span>
    if (!members.data) return 

    return(
        <div className={cls.modalWrapper} onClick={onClose}>
            <div className={cls.modalInner} onClick={(e)=>e.stopPropagation()}>
                <div className={cls.modalHeader}>
                    <Title as='h3' size='md'>
                        Привязанные сотрудники
                    </Title>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.modalContent}>
                    {members.data.data.length > 0 ? 
                    <table className={cls.table}>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>ФИО</th>
                                <th>Роль</th>
                                <th>Статус</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {members.data?.data.map((member)=>(
                                <tr key={member.id}>
                                    <td>{member.number}</td>
                                    <td>
                                        <div className={cls.contactInfo}>
                                            <span>{member.full_name}</span>
                                            <span>
                                                {member.phone}
                                            </span>
                                        </div>
                                    </td>
                                    <td>
                                        {member.role_label}
                                    </td>
                                    <td>
                                        Активный
                                    </td>
                                    <td>
                                        <ShowMoreIcon />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table> : 
                    <div><span>Не найдено связанных сотрудников</span></div>
                    }
                </div>
            </div>
        </div>
    )
}