import Title from "@/components/shared/ui/Title";
import AddRfqsItem from "../AddRfqsItem";
import cls from './AddRfqsFiles.module.css'
import { RemoveBasketIcon, UploadIcon, ViewIcon } from "@/components/shared/ui/icons";
import { useRef, useState } from "react";
import { useFormContext, useController } from "react-hook-form";
import type { RfqsDraft } from "@/components/modules/types/rfq-form.types";
import { useUploadFile } from "@/components/modules/hooks/useUploadFile";
import { FileResponse } from "@/components/modules/types/upload.types";
import Link from "next/link";

export default function AddRfqsFiles(){

    const inputRef = useRef<HTMLInputElement>(null);

    const {addFile} = useUploadFile();

    const [uploadedFiles, setUploadedFiles] = useState<FileResponse[]>([])
    const { control, getValues } = useFormContext<RfqsDraft>();

    const { field } = useController({
        control,
        name: 'attachment_ids'
    });

    const attachments = field.value ?? [];

    const handleAddFiles = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const files = Array.from(e.target.files ?? []);

        e.target.value = '';

        for (const file of files) {
            try {
                const uploaded = await addFile.mutateAsync(file);

                setUploadedFiles(prev => [
                    ...prev,
                    uploaded
                ]);

                field.onChange([
                    ...(getValues('attachment_ids') ?? []),
                    uploaded.file.id
                ]);

            } catch (error) {
                console.error('Ошибка загрузки:', error);
            }
        }
    };

    console.log(uploadedFiles)

    const handleRemoveFile = (id: string) => {
        setUploadedFiles(prev =>
            prev.filter(item => item.file.id !== id)
        );

        field.onChange(
            (getValues('attachment_ids') ?? []).filter(
                item => item !== id
            )
        );
    };


    return(
        <AddRfqsItem>
            <Title as="h3" size="md">
                Документация и вложения
            </Title>
            <div className={cls.filesWrapper}>
                <ul className={cls.filesList}>
                    {uploadedFiles.map((item,index)=>(
                        <li key={index}>
                            <span>{item.file.name}</span>
                            <div className={cls.fileButtons}>
                                <Link href={item.file.url} target="_blank">
                                    <ViewIcon />
                                </Link>
                                <button type="button" onClick={()=>handleRemoveFile(item.file.id)}>
                                    <RemoveBasketIcon />
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
                <div className={cls.filesBtnWrapper}>
                    <button 
                        className={cls.uploadBtn}
                        type="button"
                        onClick={()=>inputRef.current?.click()}
                    >
                        <UploadIcon />
                        <span>Добавить документ</span>
                    </button>
                    <input 
                        type="file" 
                        ref={inputRef}
                        onChange={handleAddFiles}
                        multiple
                        accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
                    />
                </div>
                
            </div>
        </AddRfqsItem>
    )
}