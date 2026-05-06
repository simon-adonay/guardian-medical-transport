import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Car, Users, Truck, MapPin, Calendar,
  Building2, FileText, BarChart2, Settings, X, Shield, Bell
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/trips', icon: Car, label: 'Trips & Loads' },
  { to: '/drivers', icon: Users, label: 'Drivers' },
  { to: '/fleet', icon: Truck, label: 'Fleet' },
  { to: '/tracking', icon: MapPin, label: 'Live Tracking' },
  { to: '/schedule', icon: Calendar, label: 'Schedule' },
  { to: '/brokers', icon: Building2, label: 'Brokers' },
  { to: '/billing', icon: FileText, label: 'Billing' },
  { to: '/reports', icon: BarChart2, label: 'Reports' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const location = useLocation();

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-blue-900 text-white z-30 flex flex-col
          sidebar-transition lg:translate-x-0 lg:relative lg:z-auto
          ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-blue-800">
          <div className="flex items-center gap-2.5">
            <div className="bg-white/10 rounded-lg p-1.5">
              <Shield className="w-5 h-5 text-blue-200" />
            </div>
            <div>
              <p className="text-sm font-bold leading-tight">Guardian Medical</p>
              <p className="text-xs text-blue-300 leading-tight">Transport</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-blue-300 hover:text-white p-1 rounded">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {navItems.map(({ to, icon: Icon, label }) => {
            const isActive = to === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(to);
            return (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
                  ${isActive
                    ? 'bg-white/15 text-white'
                    : 'text-blue-200 hover:bg-white/10 hover:text-white'
                  }
                `}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom user block */}
        <div className="px-4 py-4 border-t border-blue-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold">
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Admin User</p>
              <p className="text-xs text-blue-300 truncate">admin@guardian.com</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
