import { MemberItem } from "@/components/modules/types/members.types"
import cls from './MembersPageList.module.css'
import StatusBadge from "@/components/shared/ui/StatusBadge"
import { EditIcon, HistoryIcon } from "@/components/shared/ui/icons"
import { useState } from "react"
import MembersPageModal from "../MembersPageModal"
type Props = {
    members: MemberItem[]
}

export default function MembersPageList({members}:Props){

    const [memberID, setMemberID] = useState<number | null>(null);

    const handleShowModal = (id:number) =>{setMemberID(id)};
    const handleCloseModal = () =>{setMemberID(null)}
    console.log('...members = ', members)

    return(
        <div className={cls.membersList}>
            <table className={cls.table}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>ФИО</th>
                        <th>Роль</th>
                        <th>Объекты</th>
                        <th>Статус</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {members.map((member)=>(
                        <tr key={member.id}>
                            <td>{member.number}</td>
                            <td>
                                <div className={cls.memberName}>
                                    <span>{member.full_name}</span>
                                    <span>{member.phone}</span>
                                </div>
                            </td>
                            <td>
                                {member.role_label}
                            </td>
                            <td>
                                <div className={cls.objectsList}>
                                    {member.all_objects == true && 
                                    <span>
                                        Все объекты
                                    </span>}
                                    {member.objects.map((item, index)=>(
                                        <span key={index}>{item.display_name}</span>
                                    ))}
                                </div>
                            </td>
                            <td>
                                <StatusBadge status={member.status}/>
                            </td>
                            <td>
                                <div className={cls.buttons}>
                                    <button>
                                        <HistoryIcon />
                                    </button>
                                    <button onClick={()=>handleShowModal(member.id)}>
                                        <EditIcon />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {memberID!==null &&
            <MembersPageModal id={memberID} onClose={handleCloseModal}/>
            }
        </div>
    )
}