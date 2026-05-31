'use client';
import { ReactNode, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import BottomNav from './BottomNav';
import MobileDrawer from './MobileDrawer';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      setIsTablet(w >= 768 && w < 1024);
      if (w >= 768 && w < 1100) setSidebarCollapsed(true);
      else if (w >= 1100) setSidebarCollapsed(false);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const sidebarWidth = sidebarCollapsed ? 64 : 220;

  return (
    <div style={{ fontFamily: "'Segoe UI', 'Inter', system-ui, sans-serif", background: '#F5F7FA', minHeight: '100vh' }}>
      {!isMobile && (
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(p => !p)}
        />
      )}

      {isMobile && mobileMenuOpen && (
        <MobileDrawer onClose={() => setMobileMenuOpen(false)} />
      )}

      <div style={{
        marginLeft: isMobile ? 0 : sidebarWidth,
        paddingBottom: isMobile ? 72 : 0,
        transition: 'margin-left 0.2s ease',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <TopBar
          isMobile={isMobile}
          onMenuToggle={() => setMobileMenuOpen(p => !p)}
          sidebarCollapsed={sidebarCollapsed}
        />
        <main style={{
          flex: 1,
          maxWidth: isMobile ? '100%' : 1160,
          width: '100%',
          margin: '0 auto',
          padding: isMobile ? '0 16px 24px' : isTablet ? '0 24px 40px' : '0 32px 48px',
          boxSizing: 'border-box',
        }}>
          {children}
        </main>
      </div>

      {isMobile && <BottomNav />}
    </div>
  );
}
