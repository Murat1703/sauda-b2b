import Title from "@/components/shared/ui/Title";
import AddRfqsItem from "../AddRfqsItem";
import cls from './AddRfqsDelivery.module.css'
import { CalendarIcon } from "@/components/shared/ui/icons";
import { useRef } from "react";
import { formatUniversalDate } from "@/components/shared/lib/date/formatUniversalDate";
import { useFormContext, useWatch } from "react-hook-form";
import type { RfqsDraft } from "@/components/modules/types/rfq-form.types";

export default function AddRfqsDelivery() {
    const {
        setValue,
        control,
        formState: { errors }
    } = useFormContext<RfqsDraft>();

    const dateRef = useRef<HTMLInputElement>(null);

    const deliveryType = useWatch({
        control,
        name: 'delivery_mode'
    });
    const date = useWatch({
        control,
        name: 'delivery_until'

    });

    const handleChangeDeliveryType = (
        type: RfqsDraft['delivery_mode']
    ) => {
        setValue('delivery_mode', type, {
            shouldDirty: true,
            shouldValidate: true
        });
    };

    const handleChangeDate = (value: string) => {
        setValue('delivery_until', value, {
            shouldDirty: true,
            shouldValidate: true
        });
    };

    const handleShowPicker = () => {
        dateRef.current?.showPicker();
    };

    // console.log('delivery_Type' , deliveryType)

    return (
        <AddRfqsItem>
            <Title as="h3" size="md">
                Доставка
            </Title>

            <div className={cls.deliveryTypes}>
                <button
                    type="button"
                    className={deliveryType === 'supplier' ? cls.active : ''}
                    onClick={() => handleChangeDeliveryType('supplier')}
                >
                    От поставщика
                </button>

                <button
                    type="button"
                    className={deliveryType === 'any' ? cls.active : ''}
                    onClick={() => handleChangeDeliveryType('any')}
                >
                    Не важно
                </button>

                <button
                    type="button"
                    className={deliveryType === 'pick_up' ? cls.active : ''}
                    onClick={() => handleChangeDeliveryType('pick_up')}
                >
                    Самовывоз
                </button>
            </div>

            {errors.delivery_mode && (
                <span className={cls.errorMessage}>
                    {errors.delivery_mode.message}
                </span>
            )}

            <div className={cls.delvieryDate}>
                <div className={cls.top}>
                    <span>Срок поставки, до</span>
                </div>

                <div className={cls.dateWrapper}>
                    <button
                        type="button"
                        className={`${cls.dateBtn} ${
                            errors.delivery_until ? cls.inputError : ''
                        }`}
                        onClick={handleShowPicker}
                    >
                        <span>
                            {date
                                ? formatUniversalDate(date)
                                : 'Выберите дату'}
                        </span>

                        <CalendarIcon />
                    </button>

                    <input
                        type="date"
                        ref={dateRef}
                        value={date ?? ''}
                        onChange={(e) => handleChangeDate(e.target.value)}
                    />
                </div>

                {errors.delivery_until && (
                    <span className={cls.errorMessage}>
                        {errors.delivery_until.message}
                    </span>
                )}
            </div>
        </AddRfqsItem>
    );
}