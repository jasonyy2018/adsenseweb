'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
    { href: '/tutorials', label: 'Tutorials' },
    { href: '/reviews', label: 'Reviews' },
    { href: '/setups', label: 'Setups' },
    { href: '/about', label: 'About' },
];

export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 100,
                background: 'var(--bg-primary)',
                borderBottom: '1px solid var(--border)',
                transition: 'background var(--transition-normal)',
            }}
        >
            <div className="container">
                <nav
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        height: '72px',
                    }}
                >
                    {/* Logo */}
                    <Link
                        href="/"
                        style={{
                            fontSize: '1.25rem',
                            fontWeight: 700,
                            color: 'var(--text-primary)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                        }}
                    >
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                            <line x1="8" y1="21" x2="16" y2="21" />
                            <line x1="12" y1="17" x2="12" y2="21" />
                        </svg>
                        DeskCraft
                    </Link>

                    {/* Desktop Navigation */}
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '2rem',
                        }}
                        className="desktop-nav"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                style={{
                                    color: 'var(--text-secondary)',
                                    fontSize: '0.9375rem',
                                    fontWeight: 500,
                                    transition: 'color var(--transition-fast)',
                                }}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <ThemeToggle />
                    </div>

                    {/* Mobile Menu Button */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }} className="mobile-nav">
                        <ThemeToggle />
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '5px',
                                padding: '8px',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                            }}
                            aria-label="Toggle menu"
                        >
                            <span
                                style={{
                                    width: '24px',
                                    height: '2px',
                                    background: 'var(--text-primary)',
                                    transition: 'transform var(--transition-fast)',
                                    transform: mobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
                                }}
                            />
                            <span
                                style={{
                                    width: '24px',
                                    height: '2px',
                                    background: 'var(--text-primary)',
                                    opacity: mobileMenuOpen ? 0 : 1,
                                    transition: 'opacity var(--transition-fast)',
                                }}
                            />
                            <span
                                style={{
                                    width: '24px',
                                    height: '2px',
                                    background: 'var(--text-primary)',
                                    transition: 'transform var(--transition-fast)',
                                    transform: mobileMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
                                }}
                            />
                        </button>
                    </div>
                </nav>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div
                        style={{
                            paddingBottom: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                        }}
                        className="mobile-menu"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                style={{
                                    color: 'var(--text-secondary)',
                                    fontSize: '1rem',
                                    fontWeight: 500,
                                    padding: '0.5rem 0',
                                }}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            <style jsx>{`
        @media (min-width: 768px) {
          .mobile-nav,
          .mobile-menu {
            display: none !important;
          }
        }
        @media (max-width: 767px) {
          .desktop-nav {
            display: none !important;
          }
        }
      `}</style>
        </header>
    );
}
