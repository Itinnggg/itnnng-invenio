'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutGrid, Home, Package, Settings, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [username, setUsername] = useState('');

  useEffect(() => {
    setUsername(localStorage.getItem('username') || '');
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    router.push('/login');
  };

  return (
    <nav style={{ width: 72, background: '#090c12', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 0', borderRight: '1px solid #1e2535' }}>
      
      {/* Logo */}
      <div style={{ marginBottom: 32, color: '#0d9488' }}>
        <LayoutGrid size={28} />
      </div>

      {/* Nav Links */}
      <Link href="/" style={{ color: pathname === '/' ? '#fff' : '#4b5563', padding: 12 }}>
        <Home size={20} />
      </Link>
      <Link href="/products" style={{ color: pathname === '/products' ? '#fff' : '#4b5563', padding: 12 }}>
        <Package size={20} />
      </Link>

      <div style={{ flex: 1 }} />

      {/* Username avatar */}
      {username && (
        <div title={username} style={{ width: 32, height: 32, borderRadius: '50%', background: '#0d9488', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 13, fontWeight: 600, marginBottom: 8, cursor: 'default' }}>
          {username[0].toUpperCase()}
        </div>
      )}

      {/* Settings */}
      <Link href="/settings" style={{ color: pathname === '/settings' ? '#fff' : '#4b5563', padding: 12 }}>
        <Settings size={20} />
      </Link>

      {/* Logout */}
      <button onClick={handleLogout} title="Logout" style={{ color: '#4b5563', padding: 12, background: 'none', border: 'none', cursor: 'pointer' }}
        onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
        onMouseLeave={e => e.currentTarget.style.color = '#4b5563'}
      >
        <LogOut size={20} />
      </button>

    </nav>
  );
}