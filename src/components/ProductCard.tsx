import Image from 'next/image';

interface ProductCardProps {
    title: string;
    price: string;
    image: string;
    rating?: number;
    amazonLink: string;
    description?: string;
}

export function ProductCard({
    title,
    price,
    image,
    rating = 4.5,
    amazonLink,
    description,
}: ProductCardProps) {
    const renderStars = (rating: number) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;

        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push(
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="var(--accent-warm)" stroke="none">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                );
            } else if (i === fullStars && hasHalfStar) {
                stars.push(
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <defs>
                            <linearGradient id={`half-${i}`}>
                                <stop offset="50%" stopColor="var(--accent-warm)" />
                                <stop offset="50%" stopColor="var(--border)" />
                            </linearGradient>
                        </defs>
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill={`url(#half-${i})`} />
                    </svg>
                );
            } else {
                stars.push(
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="var(--border)" stroke="none">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                );
            }
        }
        return stars;
    };

    return (
        <div
            className="card"
            style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start',
            }}
        >
            {/* Product Image */}
            <div
                style={{
                    position: 'relative',
                    width: '100px',
                    height: '100px',
                    flexShrink: 0,
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    background: 'var(--bg-secondary)',
                }}
            >
                {image ? (
                    <Image
                        src={image}
                        alt={title}
                        fill
                        style={{ objectFit: 'contain', padding: '8px' }}
                        sizes="100px"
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
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" opacity="0.5">
                            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                        </svg>
                    </div>
                )}
            </div>

            {/* Product Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
                <h4
                    style={{
                        fontSize: '1rem',
                        fontWeight: 600,
                        marginBottom: '0.25rem',
                        color: 'var(--text-primary)',
                        lineHeight: 1.3,
                    }}
                >
                    {title}
                </h4>

                {description && (
                    <p
                        style={{
                            fontSize: '0.8125rem',
                            color: 'var(--text-muted)',
                            marginBottom: '0.5rem',
                            lineHeight: 1.4,
                        }}
                    >
                        {description}
                    </p>
                )}

                {/* Rating */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.5rem',
                    }}
                >
                    <div style={{ display: 'flex', gap: '2px' }}>{renderStars(rating)}</div>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                        {rating.toFixed(1)}
                    </span>
                </div>

                {/* Price & CTA */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.75rem',
                    }}
                >
                    <span
                        style={{
                            fontSize: '1.125rem',
                            fontWeight: 700,
                            color: 'var(--text-primary)',
                        }}
                    >
                        {price}
                    </span>
                    <a
                        href={amazonLink}
                        target="_blank"
                        rel="nofollow sponsored noopener"
                        className="btn btn-primary"
                        style={{
                            padding: '0.5rem 1rem',
                            fontSize: '0.8125rem',
                        }}
                    >
                        Check on Amazon
                    </a>
                </div>
            </div>
        </div>
    );
}
