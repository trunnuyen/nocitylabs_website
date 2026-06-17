import Link from 'next/link';
import AppCard from '@/components/AppCard';
import { prisma } from '@/lib/db';

export default async function Home() {
  const featuredApps = await prisma.app.findMany({ where: { pinned: true } });

  return (
    <div className="container">
      <section className="hero">
        <div className="hero-bg-glow"></div>
        <span className="hero-subtitle animate-fade-in">Nocity Labs - Simplify your life</span>
        <h1 className="animate-fade-in animate-delay-1">Building digital experiences<br />that wow users.</h1>
        <p className="animate-fade-in animate-delay-2" style={{ marginTop: '1.5rem' }}>
          We specialize in creating robust, beautiful mobile and web applications. Check out our published apps on the market.
        </p>
        <div className="hero-actions animate-fade-in animate-delay-3">
          <Link href="/apps" className="btn btn-primary">
            View Our Apps
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Get in Touch
          </Link>
        </div>
      </section>

      <section style={{ padding: '4rem 0' }}>
        <h2>Featured Apps</h2>
        <div className="app-grid">
          {featuredApps.length > 0 ? featuredApps.map(app => (
            <AppCard
              key={app.id}
              title={app.title}
              description={app.shortDescription}
              tag={app.tag}
              link={`/apps/${app.id}`}
              icon={app.icon}
            />
          )) : (
            <p style={{ color: 'var(--text-secondary)' }}>No featured apps yet. Go to the Admin dashboard to pin some!</p>
          )}
        </div>
      </section>
    </div>
  );
}
