import prisma from '@/lib/prisma';
import { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const metadata: Metadata = {
    title: 'Desk Setups - DeskCraft',
    description: 'Explore curated desk setups from developers, designers, and content creators.',
};

async function getSetups() {
    return prisma.deskSetup.findMany({
        orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
        include: {
            devices: {
                include: { device: true },
                take: 3,
            },
        },
    });
}

export default async function SetupsPage() {
    const setups = await getSetups();

    return (
        <div className="container section">
            <div style={{ marginBottom: '2rem' }}>
                <h1>Desk Setups</h1>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                    Get inspired by workspaces from creators around the world.
                </p>
            </div>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                    gap: '1.5rem',
                }}
            >
                {setups.map((setup) => (
                    <Link key={setup.id} href={`/setups/${setup.slug}`} style={{ textDecoration: 'none' }}>
                        <Card className="card" style={{ height: '100%' }}>
                            {/* Image placeholder */}
                            <div
                                style={{
                                    aspectRatio: '16/10',
                                    background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--border) 100%)',
                                    borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" opacity="0.5">
                                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                                    <line x1="8" y1="21" x2="16" y2="21" />
                                    <line x1="12" y1="17" x2="12" y2="21" />
                                </svg>
                            </div>
                            <CardHeader>
                                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    {setup.featured && <Badge>Featured</Badge>}
                                </div>
                                <CardTitle>{setup.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>{setup.description}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                    <span>By {setup.authorName}</span>
                                    <span>{setup.devices.length} devices</span>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
