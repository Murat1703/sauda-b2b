'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import EditRfqsContent from '../_components/BuyerRfqs/EditRfqsContent';

function EditRfqsPageContent() {
    const searchParams = useSearchParams();
    const id = Number(searchParams.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
        return <span>Некорректный ID заявки</span>;
    }

    return <EditRfqsContent key={id} id={id} />;
}

export default function EditRfqsPage() {
    return (
        <Suspense fallback={<span>Загрузка...</span>}>
            <EditRfqsPageContent />
        </Suspense>
    );
}