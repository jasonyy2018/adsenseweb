import prisma from '@/lib/prisma';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
    title: 'Device Library - DeskCraft',
    description: 'Browse our curated collection of desk setup gear. Monitors, keyboards, mice, and more.',
};

interface DevicePageProps {
    searchParams: Promise<{ category?: string; brand?: string }>;
}

async function getDevices(category?: string, brand?: string) {
    return prisma.device.findMany({
        where: {
            ...(category && { category }),
            ...(brand && { brand }),
        },
        orderBy: { featured: 'desc' },
    });
}

async function getCategories() {
    return prisma.category.findMany({
        orderBy: { name: 'asc' },
    });
}

async function getBrands() {
    const devices = await prisma.device.findMany({
        select: { brand: true },
        distinct: ['brand'],
        orderBy: { brand: 'asc' },
    });
    return devices.map((d) => d.brand);
}

export default async function DevicesPage({ searchParams }: DevicePageProps) {
    const params = await searchParams;
    const [devices, categories, brands] = await Promise.all([
        getDevices(params.category, params.brand),
        getCategories(),
        getBrands(),
    ]);

    return (
        <div className="container section">
            <div style={{ marginBottom: '2rem' }}>
                <h1>Device Library</h1>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                    Explore our curated collection of gear for the perfect desk setup.
                </p>
            </div>

            {/* Filters */}
            <div
                style={{
                    display: 'flex',
                    gap: '1rem',
                    flexWrap: 'wrap',
                    marginBottom: '2rem',
                    padding: '1rem',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-md)',
                }}
            >
                <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                        Category
                    </label>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <Link href="/devices">
                            <Badge variant={!params.category ? 'default' : 'outline'}>All</Badge>
                        </Link>
                        {categories.map((cat) => (
                            <Link key={cat.slug} href={`/devices?category=${cat.slug}`}>
                                <Badge variant={params.category === cat.slug ? 'default' : 'outline'}>{cat.name}</Badge>
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                        Brand
                    </label>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <Link href={params.category ? `/devices?category=${params.category}` : '/devices'}>
                            <Badge variant={!params.brand ? 'default' : 'outline'}>All</Badge>
                        </Link>
                        {brands.map((brand) => (
                            <Link
                                key={brand}
                                href={`/devices?${params.category ? `category=${params.category}&` : ''}brand=${brand}`}
                            >
                                <Badge variant={params.brand === brand ? 'default' : 'outline'}>{brand}</Badge>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Results count */}
            <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
                Showing {devices.length} {devices.length === 1 ? 'device' : 'devices'}
            </p>

            {/* Device Grid */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '1.5rem',
                }}
            >
                {devices.map((device) => (
                    <Card key={device.id} className="card">
                        <CardHeader>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                <Badge variant="outline">{device.category}</Badge>
                                {device.featured && <Badge>Featured</Badge>}
                            </div>
                            <CardTitle style={{ marginTop: '0.5rem' }}>{device.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {device.imageUrl && (
                                <div
                                    style={{
                                        position: 'relative',
                                        aspectRatio: '16/10',
                                        marginBottom: '1rem',
                                        borderRadius: 'var(--radius-sm)',
                                        overflow: 'hidden',
                                        background: 'var(--bg-secondary)',
                                    }}
                                >
                                    <Image src={device.imageUrl} alt={device.name} fill style={{ objectFit: 'contain' }} />
                                </div>
                            )}
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem', marginBottom: '1rem' }}>
                                {device.description}
                            </p>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>
                                    {device.price ? `$${device.price.toFixed(2)}` : 'Price varies'}
                                </span>
                                {device.amazonUrl && (
                                    <Button asChild>
                                        <a href={device.amazonUrl} target="_blank" rel="nofollow sponsored noopener">
                                            View on Amazon
                                        </a>
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {devices.length === 0 && (
                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    <p>No devices found matching your criteria.</p>
                    <Link href="/devices">
                        <Button variant="outline" style={{ marginTop: '1rem' }}>
                            Clear Filters
                        </Button>
                    </Link>
                </div>
            )}
        </div>
    );
}
