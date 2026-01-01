'use client';

import { Button } from '@/components/ui/button';
import { deleteSetup } from './actions';
import { useTransition } from 'react';

interface DeleteSetupButtonProps {
    id: string;
    title: string;
}

export function DeleteSetupButton({ id, title }: DeleteSetupButtonProps) {
    const [isPending, startTransition] = useTransition();

    const handleDelete = () => {
        if (confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
            startTransition(async () => {
                await deleteSetup(id);
            });
        }
    };

    return (
        <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={isPending}
        >
            {isPending ? 'Deleting...' : 'Delete'}
        </Button>
    );
}
