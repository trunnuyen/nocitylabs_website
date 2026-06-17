import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import AdminAppForm from "@/components/AdminAppForm";

export default async function EditAppPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  let app = null;

  if (!isNew) {
    app = await prisma.app.findUnique({ where: { id } });
    if (!app) notFound();
  }

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', maxWidth: '800px' }}>
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/admin" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', marginBottom: '1rem', display: 'inline-block' }}>
          ← Back to Dashboard
        </Link>
        <h1 style={{ fontSize: '2.5rem' }}>{isNew ? "Add New App" : "Edit App"}</h1>
      </div>

      <AdminAppForm app={app} isNew={isNew} />
    </div>
  );
}
