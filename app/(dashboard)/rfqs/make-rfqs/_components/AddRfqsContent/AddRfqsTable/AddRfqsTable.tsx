import Title from "@/components/shared/ui/Title";
import AddRfqsItem from "../AddRfqsItem";
import cls from './AddRfqsTable.module.css'
import Button from "@/components/shared/ui/Button";
import { ExcelIcon, PlusFilledIcon, RemoveIcon, RemoveRowIcon } from "@/components/shared/ui/icons";
import { useDictionaries } from "@/components/modules/hooks/useDictionaries";
import { useFormContext, useFieldArray } from "react-hook-form";
import type { RfqsDraft } from "@/components/modules/types/rfq-form.types";

export default function AddRfqsTable(){

    const {dictionaries} = useDictionaries();
    const { control, register } = useFormContext<RfqsDraft>();

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'items'
    });

    const handleAddItem = () => {
        append({
            name: '',
            model: '',
            quantity: 1,
            unit_id: 1
        });
    };



    if (dictionaries.isError) return <span>{dictionaries.error.message}</span>
    if (dictionaries.isLoading) return <span>Loading...</span>
    if (!dictionaries.data) return 

    console.log(dictionaries.data)

    return(
        <AddRfqsItem>
            <div className={cls.titleBlock}>
                <Title as="h3" size="md">
                    Предмет закупки
                </Title>
                <div className={cls.uploadBlock}>
                    <div>
                        <span>Подготовьте импорт с специально</span>
                        <span>подготовленного файла</span>
                    </div>
                    <Button>
                        <ExcelIcon />
                        <span>Импортировать с Excel</span>
                    </Button>
                </div>
            </div>
            <div className={cls.tableWrapper}>
                <table className={cls.table}>
                    <thead>
                        <tr>
                            <th>№</th>
                            <th>
                                <div>
                                    <span>Наименование</span>
                                    <span>*</span>
                                </div>
                            </th>
                            <th>Бренд</th>
                            <th>Модель</th>
                            <th>
                                <div>
                                    <span>Кол-во</span>
                                    <span>*</span>
                                </div>
                            </th>
                            <th>
                                <div>
                                    <span>Ед.</span>
                                    <span>*</span>
                                </div>
                            </th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {fields.map((field, index)=>(
                            <tr key={field.id}>
                                <td>{index+1}</td>
                                <td>
                                    <input placeholder="Наименование"
                                        {...register(`items.${index}.name`, {
                                            required: true
                                        })}
                                    />
                                </td>
                                <td>
                                    <input placeholder="Бренд"
                                        {...register(`items.${index}.brand`)}
                                    />
                                </td>
                                <td>
                                    <input placeholder="Модель"
                                        {...register(`items.${index}.model`, {
                                            required: true
                                        })}
                                    />
                                </td>
                                <td>
                                    <input placeholder="Количество" type="number"
                                        {...register(`items.${index}.quantity`)}
                                    />
                                </td>
                                <td>
                                    <select
                                        {...register(`items.${index}.unit_id`, {
                                            required: true,
                                            setValueAs: value =>
                                                value === '' ? null : Number(value)
                                        })}
                                    >
                                        <option value="">Ед.</option>

                                        {dictionaries.data.units.map(unit => (
                                            <option
                                                key={unit.id}
                                                value={unit.id}
                                            >
                                                {unit.name}
                                            </option>
                                        ))}
                                    </select>
                                </td>
                                <td>
                                    <button className={cls.removeRow} onClick={() => remove(index)}>
                                        <RemoveRowIcon />
                                    </button>
                                </td>
                            </tr>
                        ))}

                    </tbody>
                </table>
                <Button className={cls.addItemBtn} onClick={handleAddItem}>
                    <PlusFilledIcon />
                    <span>Добавить наименование</span>
                </Button>
            </div>
        </AddRfqsItem>

    )
}