'use client';

import { Button } from '@/components/ui/button';
import { deleteDevice } from './actions';
import { useTransition } from 'react';

interface DeleteDeviceButtonProps {
    id: string;
    name: string;
}

export function DeleteDeviceButton({ id, name }: DeleteDeviceButtonProps) {
    const [isPending, startTransition] = useTransition();

    const handleDelete = () => {
        if (confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
            startTransition(async () => {
                await deleteDevice(id);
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
