import Link from 'next/link';
import AppCard from '@/components/AppCard';
import { prisma } from '@/lib/db';

export default async function Home() {
  const featuredApp = await prisma.app.findFirst();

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
          {featuredApp && (
            <AppCard
              title={featuredApp.title}
              description={featuredApp.shortDescription}
              tag={featuredApp.tag}
              link={`/apps/${featuredApp.id}`}
              icon={featuredApp.icon}
            />
          )}
        </div>
      </section>
    </div>
  );
}
