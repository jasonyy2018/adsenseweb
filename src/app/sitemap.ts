import prisma from '@/lib/prisma';
import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://deskcraft.io';

    // Get all setups
    const setups = await prisma.deskSetup.findMany({
        select: { slug: true, updatedAt: true },
    });

    // Get all devices
    const devices = await prisma.device.findMany({
        select: { slug: true, updatedAt: true },
    });

    // Get all categories
    const categories = await prisma.category.findMany({
        select: { slug: true },
    });

    const staticPages: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        {
            url: `${baseUrl}/devices`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/setups`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/tutorials`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.5,
        },
    ];

    const setupPages: MetadataRoute.Sitemap = setups.map((setup) => ({
        url: `${baseUrl}/setups/${setup.slug}`,
        lastModified: setup.updatedAt,
        changeFrequency: 'weekly',
        priority: 0.8,
    }));

    const devicePages: MetadataRoute.Sitemap = devices.map((device) => ({
        url: `${baseUrl}/devices/${device.slug}`,
        lastModified: device.updatedAt,
        changeFrequency: 'weekly',
        priority: 0.7,
    }));

    const categoryPages: MetadataRoute.Sitemap = categories.map((category) => ({
        url: `${baseUrl}/devices?category=${category.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.6,
    }));

    return [...staticPages, ...setupPages, ...devicePages, ...categoryPages];
}
