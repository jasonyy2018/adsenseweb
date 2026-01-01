import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { createSetup } from '../actions';

export default function NewSetupPage() {
    return (
        <div className="container section">
            <div style={{ marginBottom: '2rem' }}>
                <Link href="/admin/setups" style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    ← Back to Setups
                </Link>
                <h1 style={{ marginTop: '0.5rem' }}>Create New Setup</h1>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Setup Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <form action={createSetup} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Title</label>
                            <Input name="title" placeholder="e.g., Minimal Developer Setup" required />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Slug</label>
                            <Input name="slug" placeholder="e.g., minimal-developer-setup" required />
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                                URL path: /setups/[slug]
                            </p>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Author Name</label>
                            <Input name="authorName" placeholder="e.g., Alex Chen" required />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Description</label>
                            <textarea
                                name="description"
                                placeholder="A brief description of this setup..."
                                required
                                rows={3}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius-sm)',
                                    border: '1px solid var(--border)',
                                    background: 'var(--bg-primary)',
                                    fontSize: '0.9375rem',
                                    resize: 'vertical',
                                }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Content (Markdown)</label>
                            <textarea
                                name="content"
                                placeholder="# Setup Title&#10;&#10;Describe your setup here..."
                                required
                                rows={15}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius-sm)',
                                    border: '1px solid var(--border)',
                                    background: 'var(--bg-primary)',
                                    fontFamily: 'var(--font-jetbrains)',
                                    fontSize: '0.875rem',
                                    resize: 'vertical',
                                }}
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <input type="checkbox" name="featured" />
                                Featured
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <input type="checkbox" name="published" defaultChecked />
                                Published
                            </label>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <Button type="button" variant="outline" asChild>
                                <Link href="/admin/setups">Cancel</Link>
                            </Button>
                            <Button type="submit">Create Setup</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
