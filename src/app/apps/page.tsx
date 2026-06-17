import AppCard from '@/components/AppCard';
import { prisma } from '@/lib/db';
import { App } from '@prisma/client';

export const metadata = {
  title: "Apps - Nocity Labs",
  description: "All published applications on the market.",
};

export default async function AppsPage() {
  const apps = await prisma.app.findMany({
    orderBy: { createdAt: 'asc' }
  });

  return (
    <div className="container">
      <div style={{ paddingTop: '4rem', paddingBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Published Apps</h1>
        <p>A comprehensive list of all the applications we've built and released.</p>
      </div>

      <div className="app-grid">
        {apps.map((app: App) => (
          <AppCard
            key={app.id}
            title={app.title}
            description={app.shortDescription}
            tag={app.tag}
            link={`/apps/${app.id}`}
            icon={app.icon}
          />
        ))}
      </div>
    </div>
  );
}
