import './globals.css';
import SidebarWrapper from '@/components/SidebarWrapper';

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body style={{ display: 'flex', margin: 0, background: '#0f1117' }}>
        <SidebarWrapper />
        <main style={{ flex: 1, minHeight: '100vh' }}>
          {children}
        </main>
      </body>
    </html>
  );
}