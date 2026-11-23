import { Outlet, useLocation } from 'react-router';
import { useAuth } from '../hooks/useAuth.js';
import { Spinner } from '../components/ui/Spinner.jsx';
import { ComingSoon } from '../pages/ComingSoon.jsx';

// Pre-launch switch: set VITE_COMING_SOON=true and visitors see the Coming Soon page instead of the mall.
// Admins and sellers who log in still see the real site (so shops can be set up before launch).
export const COMING_SOON = import.meta.env.VITE_COMING_SOON === 'true';

// Still reachable while the site is closed: logging in, the legal pages, and the staff areas
// (those redirect to /login on their own when nobody is logged in).
const OPEN_PATHS = ['/login', '/terms', '/privacy', '/admin', '/seller'];
const isOpen = (path) => OPEN_PATHS.some((p) => path === p || path.startsWith(`${p}/`));

export function ComingSoonGate() {
  const { user, status } = useAuth();
  const { pathname } = useLocation();

  if (!COMING_SOON || isOpen(pathname)) return <Outlet />;
  if (status === 'loading') return <Spinner />;
  if (user && (user.role === 'admin' || user.role === 'seller')) return <Outlet />;
  return <ComingSoon />;
}
