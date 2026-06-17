import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";

export async function generateStaticParams() {
  const apps = await prisma.app.findMany({ select: { id: true } });
  return apps.map((app: { id: string }): { id: string } => ({
    id: app.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const app = await prisma.app.findUnique({ where: { id } });
  if (!app) return { title: "App Not Found" };

  return {
    title: `${app.title} - Nocity Labs`,
    description: app.shortDescription,
  };
}

export default async function AppDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const app = await prisma.app.findUnique({ where: { id } });

  if (!app) {
    notFound();
  }

  const features = JSON.parse(app.features || "[]");
  const screenshots = JSON.parse(app.screenshots || "[]");

  return (
    <div className="container">
      <div className="app-detail-hero animate-fade-in">
        <div className="app-detail-icon" style={{ overflow: 'hidden' }}>
          {app.icon && (app.icon.startsWith('/') || app.icon.startsWith('http')) ? (
            <img src={app.icon} alt={`${app.title} Icon`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            app.icon
          )}
        </div>
        <span className="tag" style={{ marginBottom: '1rem' }}>{app.tag}</span>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{app.title}</h1>
        <p style={{ fontSize: '1.25rem', maxWidth: '800px' }}>{app.shortDescription}</p>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          {app.playStore && (
            <a href={app.playStore} className="btn btn-primary">Play Store</a>
          )}
          {app.appStore && (
            <a href={app.appStore} className="btn btn-secondary">App Store</a>
          )}
          {!app.playStore && !app.appStore && (
            <button className="btn btn-secondary" disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>Coming Soon</button>
          )}
        </div>
      </div>

      <div className="app-detail-content animate-fade-in animate-delay-1">
        <div className="app-detail-section">
          <h2>About the App</h2>
          <p style={{ maxWidth: '100%' }}>{app.description}</p>
        </div>

        {screenshots && screenshots.length > 0 && (
          <div className="app-detail-section">
            <h2>Screenshots</h2>
            <div className="screenshots-gallery">
              {screenshots.map((screenshot: string, index: number) => (
                <div key={index} className="screenshot-placeholder">
                  {screenshot === 'placeholder' ? (
                    <div className="screenshot-inner">
                      <span>Screenshot {index + 1}</span>
                    </div>
                  ) : (
                    <img src={screenshot} alt={`Screenshot ${index + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {features && features.length > 0 && (
          <div className="app-detail-section">
            <h2>Key Features</h2>
            <ul className="features-list">
              {features.map((feature: string, index: number) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        <div style={{ marginTop: '4rem', paddingBottom: '4rem', textAlign: 'center' }}>
          <Link href="/apps" className="btn btn-secondary">
            ← Back to all apps
          </Link>
        </div>
      </div>
    </div>
  );
}
