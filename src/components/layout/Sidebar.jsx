import { NavLink, useNavigate } from 'react-router-dom';
import {
  FiHome,
  FiUpload,
  FiMessageSquare,
  FiFileText,
  FiLogOut,
  FiMenu,
  FiX,
} from 'react-icons/fi';
import { useState } from 'react';
import { APP_NAME } from '../../utils/constants';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../utils/constants';

const navItems = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: FiHome },
  { to: ROUTES.UPLOAD, label: 'Upload', icon: FiUpload },
  { to: ROUTES.CHAT, label: 'AI Chat', icon: FiMessageSquare },
  { to: ROUTES.DOCUMENTS, label: 'Documents', icon: FiFileText },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  const navContent = (
    <>
      <div className="flex items-center gap-3 px-6 py-5 border-b border-blue-700/30">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
          <span className="text-lg font-bold text-white">+</span>
        </div>
        <div>
          <h1 className="text-lg font-bold text-white">{APP_NAME}</h1>
          <p className="text-xs text-blue-200">Document Navigator</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-blue-700/30 p-4">
        <div className="mb-3 px-2">
          <p className="text-sm font-medium text-white truncate">
            {user?.name ?? 'User'}
          </p>
          <p className="text-xs text-blue-200 truncate">{user?.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-blue-100 transition-colors hover:bg-white/10 hover:text-white"
        >
          <FiLogOut className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-40 rounded-lg bg-blue-600 p-2 text-white shadow-lg lg:hidden"
        aria-label="Open menu"
      >
        <FiMenu className="h-5 w-5" />
      </button>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col bg-gradient-to-b from-blue-700 to-blue-800 transition-transform duration-300 lg:static lg:z-auto lg:h-screen lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 text-white lg:hidden"
          aria-label="Close menu"
        >
          <FiX className="h-5 w-5" />
        </button>
        {navContent}
      </aside>
    </>
  );
}
