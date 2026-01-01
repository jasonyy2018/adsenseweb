'use client';

import { HeroSection, ArticleCard, ProductCard } from '@/components';

// Sample data - in production this would come from a CMS or MDX files
const featuredArticles = [
  {
    title: "How to Switch Between Mac and PC with One Keyboard (KVM Guide 2025)",
    excerpt: "The complete guide to setting up a dual-computer workspace with seamless keyboard and mouse switching.",
    category: "Connectivity",
    image: "",
    href: "/tutorials/kvm-switch-guide",
    readTime: "12 min read",
    date: "Dec 28, 2025",
  },
  {
    title: "The Ultimate Under-Desk Cable Management Guide",
    excerpt: "Transform your messy workspace into a clean, organized setup without drilling any holes.",
    category: "Cable Management",
    image: "",
    href: "/tutorials/cable-management",
    readTime: "8 min read",
    date: "Dec 25, 2025",
  },
  {
    title: "Best 4K Monitors for Programmers in 2025",
    excerpt: "We tested 15 monitors to find the best options for coding, with a focus on text clarity and eye comfort.",
    category: "Reviews",
    image: "",
    href: "/reviews/best-4k-monitors",
    readTime: "15 min read",
    date: "Dec 20, 2025",
  },
];

const latestArticles = [
  {
    title: "Thunderbolt 4 vs USB-C Hubs: Which Do You Actually Need?",
    excerpt: "Understanding the real differences and when the premium is worth it.",
    category: "Connectivity",
    image: "",
    href: "/tutorials/thunderbolt-vs-usb-c",
    readTime: "10 min read",
    date: "Dec 18, 2025",
  },
  {
    title: "Standing Desk Height Guide: Prevent Back Pain While Coding",
    excerpt: "Ergonomic settings for your height, plus tips for the perfect sit-stand workflow.",
    category: "Ergonomics",
    image: "",
    href: "/tutorials/standing-desk-height",
    readTime: "6 min read",
    date: "Dec 15, 2025",
  },
  {
    title: "Bias Lighting Setup: Reduce Eye Strain Effectively",
    excerpt: "The science behind monitor backlighting and how to set it up properly.",
    category: "Lighting",
    image: "",
    href: "/tutorials/bias-lighting",
    readTime: "7 min read",
    date: "Dec 12, 2025",
  },
];

const featuredProducts = [
  {
    title: "Logitech MX Keys S",
    price: "$109.99",
    image: "",
    rating: 4.7,
    amazonLink: "https://amazon.com",
    description: "Premium wireless keyboard with backlit keys",
  },
  {
    title: "CalDigit TS4 Thunderbolt Station",
    price: "$399.99",
    image: "",
    rating: 4.8,
    amazonLink: "https://amazon.com",
    description: "18 ports, 98W charging, dual 6K display support",
  },
];

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Featured Articles */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "2rem",
            }}
          >
            <h2>Featured Tutorials</h2>
            <a
              href="/tutorials"
              style={{
                fontSize: "0.9375rem",
                fontWeight: 500,
                color: "var(--accent)",
              }}
            >
              View All →
            </a>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {featuredArticles.map((article) => (
              <ArticleCard key={article.href} {...article} />
            ))}
          </div>
        </div>
      </section>

      {/* Product Recommendations */}
      <section
        className="section"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "2rem",
            }}
          >
            <div>
              <h2 style={{ marginBottom: "0.5rem" }}>Editor&apos;s Picks</h2>
              <p style={{ color: "var(--text-muted)", margin: 0 }}>
                Products we personally use and recommend
              </p>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {featuredProducts.map((product) => (
              <ProductCard key={product.title} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "2rem",
            }}
          >
            <h2>Latest Articles</h2>
            <a
              href="/tutorials"
              style={{
                fontSize: "0.9375rem",
                fontWeight: 500,
                color: "var(--accent)",
              }}
            >
              View All →
            </a>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {latestArticles.map((article) => (
              <ArticleCard key={article.href} {...article} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          padding: "4rem 0",
          background: "linear-gradient(135deg, var(--accent) 0%, #1D4ED8 100%)",
          color: "white",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h2 style={{ color: "white", marginBottom: "1rem" }}>
            Ready to Build Your Perfect Workspace?
          </h2>
          <p
            style={{
              opacity: 0.9,
              maxWidth: "500px",
              margin: "0 auto 2rem",
              color: "white",
            }}
          >
            Join our newsletter for weekly tips, product reviews, and workspace
            inspiration.
          </p>
          <form
            style={{
              display: "flex",
              gap: "0.75rem",
              maxWidth: "400px",
              margin: "0 auto",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                flex: "1 1 200px",
                padding: "0.875rem 1rem",
                borderRadius: "var(--radius-md)",
                border: "none",
                fontSize: "1rem",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "0.875rem 1.5rem",
                borderRadius: "var(--radius-md)",
                border: "none",
                background: "white",
                color: "var(--accent)",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
