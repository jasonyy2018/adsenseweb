import Link from 'next/link';

export function HeroSection() {
    return (
        <section
            style={{
                padding: '5rem 0 4rem',
                background: 'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
            }}
        >
            <div className="container">
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '3rem',
                        alignItems: 'center',
                    }}
                >
                    {/* Text Content */}
                    <div>
                        <span className="badge" style={{ marginBottom: '1rem' }}>
                            For Tech Professionals
                        </span>
                        <h1
                            style={{
                                fontSize: 'clamp(2rem, 5vw, 3rem)',
                                lineHeight: 1.1,
                                marginBottom: '1.5rem',
                            }}
                        >
                            Build Your
                            <br />
                            <span style={{ color: 'var(--accent)' }}>Perfect Workspace</span>
                        </h1>
                        <p
                            style={{
                                fontSize: '1.125rem',
                                color: 'var(--text-secondary)',
                                marginBottom: '2rem',
                                maxWidth: '480px',
                            }}
                        >
                            In-depth tutorials on cable management, KVM setups, and ergonomic desk
                            configurations. Master the art of the hybrid tech workspace.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <Link href="/tutorials" className="btn btn-primary">
                                Browse Tutorials
                            </Link>
                            <Link href="/setups" className="btn btn-secondary">
                                View Setups
                            </Link>
                        </div>

                        {/* Stats */}
                        <div
                            style={{
                                display: 'flex',
                                gap: '2rem',
                                marginTop: '3rem',
                                paddingTop: '2rem',
                                borderTop: '1px solid var(--border)',
                            }}
                        >
                            <div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>50+</div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Tutorials</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>100+</div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Products Reviewed</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>10K+</div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Readers</div>
                            </div>
                        </div>
                    </div>

                    {/* Hero Image Placeholder */}
                    <div
                        style={{
                            position: 'relative',
                            aspectRatio: '4/3',
                            borderRadius: 'var(--radius-lg)',
                            overflow: 'hidden',
                            background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--border) 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: 'var(--shadow-lg)',
                        }}
                    >
                        {/* Decorative desk illustration */}
                        <svg width="200" height="150" viewBox="0 0 200 150" fill="none">
                            {/* Desk */}
                            <rect x="20" y="100" width="160" height="8" rx="2" fill="var(--accent)" opacity="0.3" />
                            <rect x="30" y="108" width="8" height="35" rx="1" fill="var(--accent)" opacity="0.2" />
                            <rect x="162" y="108" width="8" height="35" rx="1" fill="var(--accent)" opacity="0.2" />

                            {/* Monitor */}
                            <rect x="50" y="40" width="100" height="60" rx="4" fill="var(--text-muted)" opacity="0.3" />
                            <rect x="55" y="45" width="90" height="50" rx="2" fill="var(--accent)" opacity="0.15" />
                            <rect x="90" y="100" width="20" height="5" fill="var(--text-muted)" opacity="0.3" />

                            {/* Keyboard */}
                            <rect x="60" y="85" width="50" height="12" rx="2" fill="var(--text-muted)" opacity="0.25" />

                            {/* Mouse */}
                            <ellipse cx="130" cy="90" rx="8" ry="5" fill="var(--text-muted)" opacity="0.25" />

                            {/* Plant */}
                            <circle cx="165" cy="80" r="12" fill="var(--accent-warm)" opacity="0.2" />
                            <rect x="162" y="88" width="6" height="12" rx="1" fill="var(--accent-warm)" opacity="0.15" />
                        </svg>
                        <div
                            style={{
                                position: 'absolute',
                                bottom: '1rem',
                                left: '1rem',
                                right: '1rem',
                                padding: '0.75rem',
                                background: 'rgba(255,255,255,0.9)',
                                borderRadius: 'var(--radius-sm)',
                                fontSize: '0.75rem',
                                color: 'var(--text-muted)',
                                textAlign: 'center',
                            }}
                        >
                            Featured: Minimal Developer Setup
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
