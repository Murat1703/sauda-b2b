import { CloseIcon } from '@/components/shared/ui/icons'
import cls from './SupplierInviteModal.module.css'
import Title from '@/components/shared/ui/Title'
import Button from '@/components/shared/ui/Button'
import { useInviteSupplier, useSuppliers } from '@/components/modules/hooks/useSuppliers'
import { useRef, useState } from 'react'
import { SuppliersInvite } from '../../suppliers.types'
import CheckFiledIcon from '@/components/shared/ui/icons/CheckFilledIcon'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'

type props = {
    onClose: () => void
}
export default function SupplierInviteModal({onClose}:props){ 

    const {inviteSupplier} = useInviteSupplier()

    const [form, setForm] = useState<SuppliersInvite>({
        company_name: '', 
        email: ''
    })


    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        inviteSupplier.mutate(form, {
            onSuccess: () => {
            }
        });

        if (inviteSupplier.isPending || inviteSupplier.isSuccess) return;

    };

    const handleReset = () =>{
        inviteSupplier.reset();
        setForm({
            company_name: '', 
            email: ''
        })
    }
    
    const ref = useRef<HTMLFormElement>(null);
    useClickOutside(ref, onClose)



    return(
        <div className={cls.supplierInviteModal}>
            <form ref={ref} className={cls.supplierInviteModalContent} onSubmit={ handleSubmit}>
                <div className={cls.titleBlock}>
                    <div></div>
                    <button onClick={onClose} className={cls.closeBtn}>
                        <CloseIcon />
                    </button>
                </div>
                {!inviteSupplier.isSuccess && 
                <div className={cls.content}>
                    <div className={cls.contentInner}>
                        <Title as='h3' size='lg'>
                           Пригласить поставщика 
                        </Title>
                        <span>Приглашение с ссылкой на регистрацию поступит на указанную эл. почту.</span>
                        <div className={cls.inviteInputs} >
                            <div>
                                <span>Название компании</span>
                                <input 
                                    placeholder='Введите наименовани'
                                    type='text'
                                    required
                                    value={form.company_name}
                                    onChange={(e)=>setForm((prev)=>({
                                        ...prev, 
                                        company_name: e.target.value
                                    }))}
                                />
                            </div>
                            <div>
                                <span>Email</span>
                                <input 
                                    placeholder='Введите email' 
                                    type='email'
                                    required
                                    value={form.email}
                                    onChange={(e)=>setForm((prev)=>({
                                        ...prev, 
                                        email: e.target.value
                                    }))}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                }
                {inviteSupplier.isSuccess && 
                <div className={cls.success}>
                    <div className={cls.icon}>
                        <CheckFiledIcon />
                    </div>
                    <Title as='h3' size='lg'>
                        Приглашение отправлено
                    </Title>
                    <span>Для компании {form.company_name} <br/>
                    на эл.адрес  {form.email}
                    </span>
                </div>}
                {inviteSupplier.isError && (
                    <span className={cls.error}>
                        {inviteSupplier.error.message}
                    </span>
                )}
                <div className={cls.modalFooter}>
                    {inviteSupplier.isSuccess && 
                    <Button type={ 'button' } disabled={inviteSupplier.isPending}  className={cls.sendAgain} onClick={handleReset} >
                        Отправить еще
                    </Button>
                    }
                    {!inviteSupplier.isSuccess && 
                    <Button type={'submit'} disabled={inviteSupplier.isPending}  >
                        Отправить
                    </Button>}
                </div>
            </form>
        </div>
    )
}