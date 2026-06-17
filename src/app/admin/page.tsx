import { prisma } from "@/lib/db";
import { deleteApp } from "./actions";
import Link from "next/link";

export default async function AdminPage() {
  const apps = await prisma.app.findMany({ orderBy: { createdAt: 'desc' }});

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Admin Dashboard</h1>
          <p>Manage your portfolio apps below.</p>
        </div>
        <Link href="/admin/edit/new" className="btn btn-primary">
          + Add New App
        </Link>
      </div>

      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Your Apps</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {apps.map(app => (
          <div key={app.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid var(--card-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ fontSize: '2rem', width: '3rem', textAlign: 'center' }}>
                 {app.icon.startsWith('/') || app.icon.startsWith('http') ? (
                    <img src={app.icon} alt="Icon" style={{ width: '100%', borderRadius: '0.25rem' }} />
                 ) : (
                    app.icon
                 )}
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{app.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{app.id}</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link href={`/admin/edit/${app.id}`} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                Edit
              </Link>
              <form action={deleteApp}>
                <input type="hidden" name="id" value={app.id} />
                <button type="submit" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', borderColor: '#ef4444', color: '#ef4444' }}>Delete</button>
              </form>
            </div>
          </div>
        ))}
        {apps.length === 0 && <p>No apps found.</p>}
      </div>
    </div>
  );
}
