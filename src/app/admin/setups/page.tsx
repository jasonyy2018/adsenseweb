import prisma from '@/lib/prisma';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DeleteSetupButton } from './DeleteSetupButton';

async function getSetups() {
    return prisma.deskSetup.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            _count: { select: { devices: true } },
        },
    });
}

export default async function AdminSetupsPage() {
    const setups = await getSetups();

    return (
        <div className="container section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1>Manage Setups</h1>
                    <p style={{ color: 'var(--text-muted)' }}>{setups.length} desk setups</p>
                </div>
                <Button asChild>
                    <Link href="/admin/setups/new">+ New Setup</Link>
                </Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {setups.map((setup) => (
                    <Card key={setup.id}>
                        <CardHeader>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                <div>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                        {setup.featured && <Badge>Featured</Badge>}
                                        {!setup.published && <Badge variant="outline">Draft</Badge>}
                                    </div>
                                    <CardTitle>{setup.title}</CardTitle>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                                        /{setup.slug} · {setup._count.devices} devices · By {setup.authorName}
                                    </p>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <Button asChild variant="outline" size="sm">
                                        <Link href={`/setups/${setup.slug}`} target="_blank">View</Link>
                                    </Button>
                                    <Button asChild size="sm">
                                        <Link href={`/admin/setups/${setup.id}/edit`}>Edit</Link>
                                    </Button>
                                    <DeleteSetupButton id={setup.id} title={setup.title} />
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p style={{ color: 'var(--text-muted)' }}>{setup.description}</p>
                        </CardContent>
                    </Card>
                ))}

                {setups.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                        <p>No setups yet.</p>
                        <Button asChild style={{ marginTop: '1rem' }}>
                            <Link href="/admin/setups/new">Create Your First Setup</Link>
                        </Button>
                    </div>
                )}
            </div>

            <div style={{ marginTop: '2rem' }}>
                <Link href="/admin" style={{ color: 'var(--text-muted)' }}>← Back to Dashboard</Link>
            </div>
        </div>
    );
}
