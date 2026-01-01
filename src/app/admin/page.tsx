import prisma from '@/lib/prisma';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

async function getStats() {
    const [setupCount, deviceCount, categoryCount] = await Promise.all([
        prisma.deskSetup.count(),
        prisma.device.count(),
        prisma.category.count(),
    ]);
    return { setupCount, deviceCount, categoryCount };
}

export default async function AdminDashboard() {
    const stats = await getStats();

    return (
        <div className="container section">
            <div style={{ marginBottom: '2rem' }}>
                <h1>Admin Dashboard</h1>
                <p style={{ color: 'var(--text-muted)' }}>Manage your desk setups and devices</p>
            </div>

            {/* Stats Cards */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1.5rem',
                    marginBottom: '3rem',
                }}
            >
                <Card>
                    <CardHeader>
                        <CardDescription>Total Setups</CardDescription>
                        <CardTitle style={{ fontSize: '2.5rem' }}>{stats.setupCount}</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader>
                        <CardDescription>Total Devices</CardDescription>
                        <CardTitle style={{ fontSize: '2.5rem' }}>{stats.deviceCount}</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader>
                        <CardDescription>Categories</CardDescription>
                        <CardTitle style={{ fontSize: '2.5rem' }}>{stats.categoryCount}</CardTitle>
                    </CardHeader>
                </Card>
            </div>

            {/* Quick Actions */}
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Quick Actions</h2>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <Button asChild>
                        <Link href="/admin/setups">Manage Setups</Link>
                    </Button>
                    <Button asChild variant="outline">
                        <Link href="/admin/devices">Manage Devices</Link>
                    </Button>
                    <Button asChild variant="outline">
                        <Link href="/admin/setups/new">Create New Setup</Link>
                    </Button>
                </div>
            </div>

            {/* Navigation */}
            <Card>
                <CardHeader>
                    <CardTitle>Content Management</CardTitle>
                </CardHeader>
                <CardContent>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <Link href="/admin/setups" style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
                            <span>Desk Setups</span>
                            <span style={{ color: 'var(--text-muted)' }}>{stats.setupCount} items →</span>
                        </Link>
                        <Link href="/admin/devices" style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
                            <span>Devices</span>
                            <span style={{ color: 'var(--text-muted)' }}>{stats.deviceCount} items →</span>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
