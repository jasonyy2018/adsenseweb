'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function deleteDevice(id: string) {
    await prisma.device.delete({
        where: { id },
    });
    revalidatePath('/admin/devices');
    revalidatePath('/devices');
}
