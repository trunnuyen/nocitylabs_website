import Link from 'next/link';

interface AppCardProps {
  title: string;
  description: string;
  tag: string;
  link: string;
  icon?: string;
}

export default function AppCard({ title, description, tag, link, icon = "📱" }: AppCardProps) {
  const isImage = icon.startsWith('/') || icon.startsWith('http');

  return (
    <Link href={link} className="app-card" style={{ display: 'flex', textDecoration: 'none' }}>
      <div className="app-card-image-container">
        {isImage ? (
          <img src={icon} alt={`${title} Icon`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div style={{ fontSize: '3rem', opacity: 0.5 }}>{icon}</div>
        )}
      </div>
      <div className="app-card-content">
        <h3 className="app-card-title">{title}</h3>
        <p className="app-card-description">{description}</p>
        <div className="app-card-footer">
          <span className="tag">{tag}</span>
          <span className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}>
            View Details
          </span>
        </div>
      </div>
    </Link>
  );
}
