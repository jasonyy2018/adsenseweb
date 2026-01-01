import Image from 'next/image';
import Link from 'next/link';

interface ArticleCardProps {
    title: string;
    excerpt: string;
    category: string;
    image: string;
    href: string;
    readTime: string;
    author?: string;
    date?: string;
}

export function ArticleCard({
    title,
    excerpt,
    category,
    image,
    href,
    readTime,
    author = 'DeskCraft',
    date,
}: ArticleCardProps) {
    return (
        <Link href={href} style={{ textDecoration: 'none' }}>
            <article
                className="card"
                style={{
                    padding: 0,
                    overflow: 'hidden',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                {/* Image */}
                <div
                    style={{
                        position: 'relative',
                        aspectRatio: '16/10',
                        overflow: 'hidden',
                        background: 'var(--bg-secondary)',
                    }}
                >
                    {image ? (
                        <Image
                            src={image}
                            alt={title}
                            fill
                            style={{
                                objectFit: 'cover',
                                transition: 'transform 0.3s ease',
                            }}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    ) : (
                        <div
                            style={{
                                width: '100%',
                                height: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" opacity="0.5">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                <circle cx="8.5" cy="8.5" r="1.5" />
                                <polyline points="21 15 16 10 5 21" />
                            </svg>
                        </div>
                    )}
                    <span
                        className="badge"
                        style={{
                            position: 'absolute',
                            top: '0.75rem',
                            left: '0.75rem',
                            background: 'var(--bg-primary)',
                        }}
                    >
                        {category}
                    </span>
                </div>

                {/* Content */}
                <div
                    style={{
                        padding: '1.25rem',
                        display: 'flex',
                        flexDirection: 'column',
                        flex: 1,
                    }}
                >
                    <h3
                        style={{
                            fontSize: '1.125rem',
                            fontWeight: 600,
                            marginBottom: '0.5rem',
                            color: 'var(--text-primary)',
                            lineHeight: 1.4,
                        }}
                    >
                        {title}
                    </h3>
                    <p
                        style={{
                            fontSize: '0.9375rem',
                            color: 'var(--text-muted)',
                            marginBottom: '1rem',
                            flex: 1,
                            lineHeight: 1.5,
                        }}
                    >
                        {excerpt}
                    </p>

                    {/* Meta */}
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            fontSize: '0.8125rem',
                            color: 'var(--text-muted)',
                            paddingTop: '1rem',
                            borderTop: '1px solid var(--border)',
                        }}
                    >
                        <span>{author}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {date && <span>{date}</span>}
                            <span>·</span>
                            <span>{readTime}</span>
                        </div>
                    </div>
                </div>
            </article>
        </Link>
    );
}
