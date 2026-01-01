import prisma from '@/lib/prisma';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DeleteDeviceButton } from './DeleteDeviceButton';

async function getDevices() {
    return prisma.device.findMany({
        orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
        include: {
            _count: { select: { setups: true } },
        },
    });
}

export default async function AdminDevicesPage() {
    const devices = await getDevices();

    return (
        <div className="container section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1>Manage Devices</h1>
                    <p style={{ color: 'var(--text-muted)' }}>{devices.length} devices</p>
                </div>
                <Button asChild>
                    <Link href="/admin/devices/new">+ New Device</Link>
                </Button>
            </div>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                    gap: '1rem',
                }}
            >
                {devices.map((device) => (
                    <Card key={device.id}>
                        <CardHeader>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                <div>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                        <Badge variant="outline">{device.category}</Badge>
                                        {device.featured && <Badge>Featured</Badge>}
                                    </div>
                                    <CardTitle style={{ fontSize: '1rem' }}>{device.name}</CardTitle>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem' }}>
                                        {device.brand} · ${device.price?.toFixed(2) || 'N/A'}
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                                Used in {device._count.setups} setups
                            </p>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <Button asChild variant="outline" size="sm">
                                    <Link href={`/admin/devices/${device.id}/edit`}>Edit</Link>
                                </Button>
                                <DeleteDeviceButton id={device.id} name={device.name} />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {devices.length === 0 && (
                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    <p>No devices yet.</p>
                    <Button asChild style={{ marginTop: '1rem' }}>
                        <Link href="/admin/devices/new">Add Your First Device</Link>
                    </Button>
                </div>
            )}

            <div style={{ marginTop: '2rem' }}>
                <Link href="/admin" style={{ color: 'var(--text-muted)' }}>← Back to Dashboard</Link>
            </div>
        </div>
    );
}
