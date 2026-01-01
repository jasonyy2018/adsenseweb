import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface SetupPageProps {
    params: Promise<{ slug: string }>;
}

async function getSetup(slug: string) {
    return prisma.deskSetup.findUnique({
        where: { slug },
        include: {
            devices: {
                include: {
                    device: true,
                },
            },
        },
    });
}

export async function generateMetadata({ params }: SetupPageProps): Promise<Metadata> {
    const { slug } = await params;
    const setup = await getSetup(slug);

    if (!setup) {
        return { title: 'Setup Not Found - DeskCraft' };
    }

    return {
        title: `${setup.title} - DeskCraft`,
        description: setup.description,
        openGraph: {
            title: setup.title,
            description: setup.description,
            type: 'article',
            images: setup.imageUrl ? [setup.imageUrl] : undefined,
        },
    };
}

export async function generateStaticParams() {
    const setups = await prisma.deskSetup.findMany({
        select: { slug: true },
    });
    return setups.map((s) => ({ slug: s.slug }));
}

export default async function SetupDetailPage({ params }: SetupPageProps) {
    const { slug } = await params;
    const setup = await getSetup(slug);

    if (!setup) {
        notFound();
    }

    return (
        <article className="container section">
            {/* Breadcrumb */}
            <nav style={{ marginBottom: '2rem', fontSize: '0.875rem' }}>
                <Link href="/" style={{ color: 'var(--text-muted)' }}>
                    Home
                </Link>
                <span style={{ margin: '0 0.5rem', color: 'var(--text-muted)' }}>/</span>
                <Link href="/setups" style={{ color: 'var(--text-muted)' }}>
                    Setups
                </Link>
                <span style={{ margin: '0 0.5rem', color: 'var(--text-muted)' }}>/</span>
                <span style={{ color: 'var(--text-primary)' }}>{setup.title}</span>
            </nav>

            {/* Header */}
            <header style={{ marginBottom: '2rem' }}>
                {setup.featured && <Badge style={{ marginBottom: '1rem' }}>Featured Setup</Badge>}
                <h1 style={{ marginBottom: '0.5rem' }}>{setup.title}</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', marginBottom: '1rem' }}>{setup.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    <span>By {setup.authorName}</span>
                    <span>•</span>
                    <span>{new Date(setup.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
            </header>

            {/* Featured Image Placeholder */}
            {setup.imageUrl && (
                <div
                    style={{
                        aspectRatio: '16/9',
                        background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--border) 100%)',
                        borderRadius: 'var(--radius-lg)',
                        marginBottom: '3rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <span style={{ color: 'var(--text-muted)' }}>Featured Image: {setup.imageUrl}</span>
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '3rem' }}>
                {/* Main Content */}
                <div>
                    <div
                        style={{
                            lineHeight: 1.8,
                            fontSize: '1.0625rem',
                        }}
                        dangerouslySetInnerHTML={{
                            __html: setup.content
                                .split('\n')
                                .map((line) => {
                                    if (line.startsWith('# ')) return `<h1 style="margin-top:2rem;margin-bottom:1rem">${line.slice(2)}</h1>`;
                                    if (line.startsWith('## ')) return `<h2 style="margin-top:2rem;margin-bottom:1rem">${line.slice(3)}</h2>`;
                                    if (line.startsWith('- **'))
                                        return `<li style="margin-left:1.5rem;margin-bottom:0.5rem">${line.slice(2).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</li>`;
                                    if (line.startsWith('- ')) return `<li style="margin-left:1.5rem;margin-bottom:0.5rem">${line.slice(2)}</li>`;
                                    if (line.trim() === '') return '<br/>';
                                    return `<p style="margin-bottom:1rem">${line}</p>`;
                                })
                                .join(''),
                        }}
                    />
                </div>

                {/* Sidebar - Devices Used */}
                <aside>
                    <Card>
                        <CardHeader>
                            <CardTitle>Devices in This Setup</CardTitle>
                            <CardDescription>Gear used to build this workspace</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {setup.devices.length > 0 ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {setup.devices.map(({ device, note }) => (
                                        <div
                                            key={device.id}
                                            style={{
                                                padding: '1rem',
                                                background: 'var(--bg-secondary)',
                                                borderRadius: 'var(--radius-sm)',
                                            }}
                                        >
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                                <div>
                                                    <h4 style={{ fontSize: '0.9375rem', marginBottom: '0.25rem' }}>{device.name}</h4>
                                                    <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{device.brand}</p>
                                                    {note && <p style={{ fontSize: '0.8125rem', color: 'var(--accent)', marginTop: '0.25rem' }}>{note}</p>}
                                                </div>
                                                {device.price && (
                                                    <span style={{ fontWeight: 600, fontSize: '0.9375rem' }}>${device.price.toFixed(2)}</span>
                                                )}
                                            </div>
                                            {device.amazonUrl && (
                                                <Button size="sm" className="w-full" style={{ marginTop: '0.75rem' }} asChild>
                                                    <a href={device.amazonUrl} target="_blank" rel="nofollow sponsored noopener">
                                                        Check on Amazon
                                                    </a>
                                                </Button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p style={{ color: 'var(--text-muted)' }}>No devices listed for this setup.</p>
                            )}
                        </CardContent>
                    </Card>
                </aside>
            </div>
        </article>
    );
}
