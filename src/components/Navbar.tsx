import Link from 'next/link';
import Image from 'next/image';
import ThemeSwitcher from './ThemeSwitcher';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link href="/" className="navbar-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Image src="/logos/nocityicon.png" alt="NocityLabs Logo" width={32} height={32} style={{ objectFit: 'contain', borderRadius: '4px' }} />
          NocityLabs.
        </Link>
        <div className="navbar-links" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link href="/" className="navbar-link">
            Home
          </Link>
          <Link href="/apps" className="navbar-link">
            Apps
          </Link>
          <Link href="/contact" className="navbar-link">
            Contact
          </Link>
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
}
