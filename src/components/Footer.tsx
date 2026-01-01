'use client';

import Link from 'next/link';

const footerLinks = {
    tutorials: [
        { href: '/tutorials/kvm-guide', label: 'KVM Switch Guide' },
        { href: '/tutorials/cable-management', label: 'Cable Management' },
        { href: '/tutorials/monitor-setup', label: 'Monitor Setup' },
        { href: '/tutorials/ergonomics', label: 'Ergonomics' },
    ],
    resources: [
        { href: '/reviews', label: 'Product Reviews' },
        { href: '/setups', label: 'Desk Setups' },
        { href: '/tools', label: 'Productivity Tools' },
        { href: '/checklist', label: 'Setup Checklist' },
    ],
    company: [
        { href: '/about', label: 'About Us' },
        { href: '/contact', label: 'Contact' },
        { href: '/privacy', label: 'Privacy Policy' },
        { href: '/terms', label: 'Terms of Service' },
    ],
};

export function Footer() {
    return (
        <footer
            style={{
                background: 'var(--bg-secondary)',
                borderTop: '1px solid var(--border)',
                marginTop: '4rem',
            }}
        >
            <div className="container">
                {/* Newsletter Section */}
                <div
                    style={{
                        padding: '3rem 0',
                        borderBottom: '1px solid var(--border)',
                        textAlign: 'center',
                    }}
                >
                    <h3 style={{ marginBottom: '0.5rem' }}>Stay Updated</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', maxWidth: '400px', margin: '0 auto 1.5rem' }}>
                        Get the latest desk setup tips, product reviews, and workspace inspiration.
                    </p>
                    <form
                        style={{
                            display: 'flex',
                            gap: '0.75rem',
                            maxWidth: '400px',
                            margin: '0 auto',
                            flexWrap: 'wrap',
                            justifyContent: 'center',
                        }}
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <input
                            type="email"
                            placeholder="Enter your email"
                            style={{
                                flex: '1 1 200px',
                                padding: '0.75rem 1rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border)',
                                background: 'var(--bg-primary)',
                                color: 'var(--text-primary)',
                                fontSize: '0.9375rem',
                            }}
                        />
                        <button className="btn btn-primary" type="submit">
                            Subscribe
                        </button>
                    </form>
                </div>

                {/* Links Section */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                        gap: '2rem',
                        padding: '3rem 0',
                    }}
                >
                    <div>
                        <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                            Tutorials
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {footerLinks.tutorials.map((link) => (
                                <li key={link.href} style={{ marginBottom: '0.5rem' }}>
                                    <Link
                                        href={link.href}
                                        style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                            Resources
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {footerLinks.resources.map((link) => (
                                <li key={link.href} style={{ marginBottom: '0.5rem' }}>
                                    <Link
                                        href={link.href}
                                        style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                            Company
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {footerLinks.company.map((link) => (
                                <li key={link.href} style={{ marginBottom: '0.5rem' }}>
                                    <Link
                                        href={link.href}
                                        style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                            Follow Us
                        </h4>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2">
                                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                                </svg>
                            </a>
                            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2">
                                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                                </svg>
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div
                    style={{
                        padding: '1.5rem 0',
                        borderTop: '1px solid var(--border)',
                        textAlign: 'center',
                    }}
                >
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', margin: 0 }}>
                        © {new Date().getFullYear()} DeskCraft. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
