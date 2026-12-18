import { Head } from '@inertiajs/react';
import ErrorState from '@/components/pokedex/error-state';

export default function ErrorPage({
    status,
    title,
    message,
    retryable,
}: {
    status: number;
    title: string;
    message: string;
    retryable: boolean;
}) {
    return (
        <>
            <Head title={title} />
            <ErrorState
                status={status}
                title={title}
                message={message}
                retryable={retryable}
            />
        </>
    );
}
