import type { User } from "@/stores/useAuthStore"
import cls from './ProfileModalName.module.css'
import Title from "../../../Title"
import StatusBadge from "../../../StatusBadge"
import { useState } from "react"
import { useUpdateProfile } from "@/components/modules/hooks/useUpdateProfile"
import { EditIcon, CheckFilledIcon } from "../../../icons"

type EditProfileData= {
    last_name: string,
    first_name: string,
    middle_name: string 
}
type props = {
    user: User
}
export default function ProfileModalName ({user}: props) {

    const {updateProfile, isLoading, error} = useUpdateProfile();

    const [isEdit, setIsEdit] = useState({
        last_name: false,
        first_name: false,
        middle_name: false
    });

    
    const [editData, setEditData] = useState<EditProfileData>({
        last_name: user?.member.last_name ?? "",
        first_name: user?.member.first_name ?? "",
        middle_name: user?.member.middle_name ?? ""
    });

    const handleEdit = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setEditData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSave = async (field: keyof typeof editData) => {
        try {
            await updateProfile({
                [field]: editData[field]
            });

            setIsEdit(prev => ({
                ...prev,
                [field]: false
            }));

        } catch (error) {
            console.error(error);
        }
    };

    return(
        <div className={cls.mainInfo}>
            <div className={cls.mainInfoTitle}>
                <Title as='h4' size='md'>
                    Основные данные
                </Title>
                <StatusBadge status={user?.member.status}/>
            </div>
            <ul className={cls.mainInfoList}>
                <li>
                    <span>ID</span>
                    <div>
                        <span>{user?.member.number}</span>
                    </div>
                </li>
                <li>
                    <span>Роль</span>
                    <div>
                        <span>{user?.member.role_label}</span>
                    </div>
                </li>
                <li>
                    <span>Фамилия</span>
                    <div>
                        {!isEdit.last_name &&
                            <span>{user?.member.last_name}</span>
                        }
                        {isEdit.last_name && 
                            <input name='last_name' value={editData.last_name} onChange={handleEdit}/>
                        }
                        {!isEdit.last_name && 
                            <button onClick={()=>setIsEdit(prev=> ({
                                        ...prev,
                                        last_name: true
                                    }))}>
                                <EditIcon />
                            </button>
                        }
                        {isEdit.last_name &&
                            <button onClick={()=>handleSave('last_name')} disabled={isLoading}>
                                <CheckFilledIcon />
                            </button>
                        } 
                    </div>
                </li>
                <li>
                    <span>Имя</span>
                    <div>
                        {!isEdit.first_name &&
                            <span>{user?.member.first_name}</span>
                        }
                        {isEdit.first_name && 
                            <input 
                                name='first_name' 
                                value={editData.first_name} 
                                onChange={handleEdit}
                            />
                        }
                        {!isEdit.first_name && 
                            <button onClick={()=>setIsEdit(prev=> ({
                                        ...prev,
                                        first_name: true
                                    }))}>
                                <EditIcon />
                            </button>
                        }
                        {isEdit.first_name &&
                            <button onClick={()=>handleSave('first_name')} disabled={isLoading}>
                                <CheckFilledIcon />
                            </button>
                        } 
                    </div>
                </li>
                <li>
                    <span>Отчество</span>
                    <div>
                        {!isEdit.middle_name &&
                            <span>{user?.member.middle_name}</span>
                        }
                        {isEdit.middle_name && 
                            <input 
                                name='middle_name' 
                                value={editData.middle_name} 
                                onChange={handleEdit}
                            />
                        }
                        {!isEdit.middle_name && 
                            <button onClick={()=>setIsEdit(prev=> ({
                                            ...prev,
                                            middle_name: true
                                        }))}>
                                <EditIcon />
                            </button>
                        }
                        {isEdit.middle_name &&
                            <button onClick={()=>handleSave('middle_name')} disabled={isLoading}>
                                <CheckFilledIcon />
                            </button>
                        } 
                    </div>
                </li>
                <li>
                    <span>Объекты</span>
                    <div>
                        <span>{user?.member.all_objects==true ? "Все объекты": "Не все объекты"}</span>
                    </div>
                </li>
            </ul>
        </div>
    )
}