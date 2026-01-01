'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function deleteSetup(id: string) {
    await prisma.deskSetup.delete({
        where: { id },
    });
    revalidatePath('/admin/setups');
    revalidatePath('/setups');
}

export async function createSetup(formData: FormData) {
    const title = formData.get('title') as string;
    const slug = formData.get('slug') as string;
    const description = formData.get('description') as string;
    const content = formData.get('content') as string;
    const authorName = formData.get('authorName') as string;
    const featured = formData.get('featured') === 'on';
    const published = formData.get('published') === 'on';

    await prisma.deskSetup.create({
        data: {
            title,
            slug,
            description,
            content,
            authorName,
            featured,
            published,
        },
    });

    revalidatePath('/admin/setups');
    revalidatePath('/setups');
    redirect('/admin/setups');
}

export async function updateSetup(id: string, formData: FormData) {
    const title = formData.get('title') as string;
    const slug = formData.get('slug') as string;
    const description = formData.get('description') as string;
    const content = formData.get('content') as string;
    const authorName = formData.get('authorName') as string;
    const featured = formData.get('featured') === 'on';
    const published = formData.get('published') === 'on';

    await prisma.deskSetup.update({
        where: { id },
        data: {
            title,
            slug,
            description,
            content,
            authorName,
            featured,
            published,
        },
    });

    revalidatePath('/admin/setups');
    revalidatePath('/setups');
    revalidatePath(`/setups/${slug}`);
    redirect('/admin/setups');
}
