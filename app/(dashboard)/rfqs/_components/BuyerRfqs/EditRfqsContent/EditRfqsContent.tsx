'use client';

import { useRfqsItem } from '@/components/modules/hooks/useRfqs';
import AddRfqsContent from '../../../make-rfqs/_components/AddRfqsContent';
import type { RfqsDraft } from '@/components/modules/types/rfq-form.types';

type Props = {
    id: number;
};

export default function EditRfqsContent({ id }: Props) {

    const { rfqsItem } = useRfqsItem(id);

    console.log('rfqsItem.data = ',rfqsItem.data)

    if (rfqsItem.isLoading) {
        return <span>Загрузка заявки...</span>;
    }

    if (rfqsItem.isError) {
        return <span>{rfqsItem.error.message}</span>;
    }

    if (!rfqsItem.data?.rfq) return null;

    const rfq = rfqsItem.data.rfq;

    const initialValues: RfqsDraft = {
        title: rfq.title,

        category_ids: rfq.categories.map(
            category => category.id
        ),

        object_id: rfq.object?.id ?? null,

        summary_mode: rfq.summary_mode,
        summary_days: rfq.summary_days,

        budget: rfq.budget,

        payment_mode: rfq.payment_mode,
        payment_term: rfq.payment_term,
        payment_term_id: rfq.payment_term?.id ?? null,
        delivery_mode: rfq.delivery_mode ?? 'supplier',
        delivery_until: rfq.delivery_until,
        contact_email: rfq.contact_email,

        items: (rfq.items ?? []).map(item => ({
            name: item.name,
            brand: item.brand ?? '',
            model: item.model ?? '',
            quantity: item.quantity,
            unit_id: item.unit.id
        })),

        attachment_ids: (rfq.attachments ?? []).map(
            file => file.id
        )
    };

    return (
        <AddRfqsContent
            key={id}
            rfqId={id}
            initialValues={initialValues}
        />
    );
}