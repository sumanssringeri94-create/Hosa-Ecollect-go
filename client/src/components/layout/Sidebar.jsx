import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import UserAvatar from '../common/UserAvatar';
import {
  LayoutDashboard,
  CalendarPlus,
  Package,
  Compass,
  BookOpen,
  Bell,
  User,
  LogOut,
  Users,
  Factory,
  Truck,
  Layers,
  BarChart3,
  Settings,
  Recycle,
  Sparkles,
  CheckSquare,
  Boxes,
  FileText,
  Clock,
  MapPin,
  X,
} from 'lucide-react';

export const SIDEBAR_CONFIGS = {
  user: [
    { name: 'Overview', path: '/user/dashboard', icon: LayoutDashboard },
    { name: 'My Pickup Requests', path: '/user/pickups', icon: Package },
    { name: 'Schedule Pickup', path: '/user/schedule', icon: CalendarPlus, highlight: true },
    { name: 'Track Collection', path: '/user/track', icon: Compass },
    { name: 'E-Waste Guide', path: '/user/guide', icon: BookOpen },
    { name: 'Notifications', path: '/user/notifications', icon: Bell },
    { name: 'Profile Settings', path: '/user/profile', icon: User },
  ],
  admin: [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Pickup Requests', path: '/admin/pickups', icon: Package },
    { name: 'User Directory', path: '/admin/users', icon: Users },
    { name: 'Recycler Partners', path: '/admin/recyclers', icon: Factory },
    { name: 'Logistics Fleets', path: '/admin/logistics', icon: Truck },
    { name: 'Assignments Matrix', path: '/admin/assignments', icon: CheckSquare, highlight: true },
    { name: 'E-Waste Categories', path: '/admin/categories', icon: Layers },
    { name: 'Reports & Analytics', path: '/admin/reports', icon: BarChart3 },
    { name: 'Notifications', path: '/admin/notifications', icon: Bell },
    { name: 'System Settings', path: '/admin/settings', icon: Settings },
  ],
  recycler: [
    { name: 'Dashboard', path: '/recycler/dashboard', icon: LayoutDashboard },
    { name: 'Assigned Requests', path: '/recycler/assigned', icon: Package },
    { name: 'Incoming E-Waste', path: '/recycler/incoming', icon: Truck },
    { name: 'Recycling Operations', path: '/recycler/operations', icon: Recycle, highlight: true },
    { name: 'Recovered Inventory', path: '/recycler/inventory', icon: Boxes },
    { name: 'Material Reports', path: '/recycler/reports', icon: FileText },
    { name: 'Facility Profile', path: '/recycler/profile', icon: User },
  ],
  logistics: [
    { name: 'Dashboard', path: '/logistics/dashboard', icon: LayoutDashboard },
    { name: 'Assigned Pickups', path: '/logistics/pickups', icon: Package },
    { name: 'Collection Schedule', path: '/logistics/schedule', icon: Clock },
    { name: 'Pickup History', path: '/logistics/history', icon: CheckSquare },
    { name: 'Delivery Status & Map', path: '/logistics/delivery', icon: MapPin, highlight: true },
    { name: 'Driver Profile', path: '/logistics/profile', icon: User },
  ],
};

const ROLE_THEMES = {
  user: {
    badge: 'Citizen Portal',
    badgeColor: 'bg-pastel-blue text-brand-blue border border-pastel-blueBorder font-bold',
    activeBg: 'bg-brand-blue text-white shadow-sm font-bold',
    accentText: 'text-brand-blue',
  },
  admin: {
    badge: 'Admin Control Tower',
    badgeColor: 'bg-pastel-amber text-amber-900 border border-pastel-amberBorder font-bold',
    activeBg: 'bg-brand-navy text-white shadow-sm font-bold',
    accentText: 'text-brand-navy',
  },
  recycler: {
    badge: 'Recycling Facility',
    badgeColor: 'bg-pastel-sage text-emerald-900 border border-pastel-sageBorder font-bold',
    activeBg: 'bg-amber-500 text-brand-navy shadow-btn-3d-sm font-bold',
    accentText: 'text-amber-700',
  },
  logistics: {
    badge: 'Logistics Fleet',
    badgeColor: 'bg-pastel-lavender text-purple-900 border border-pastel-lavenderBorder font-bold',
    activeBg: 'bg-brand-blue text-white shadow-sm font-bold',
    accentText: 'text-brand-blue',
  },
};

export default function Sidebar({ isOpen, onClose, onOpenRoleModal }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const role = user?.role || 'user';
  const navItems = SIDEBAR_CONFIGS[role] || SIDEBAR_CONFIGS.user;
  const theme = ROLE_THEMES[role] || ROLE_THEMES.user;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-brand-navy/50 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-72 bg-white border-r border-cream-400 flex flex-col justify-between transition-transform duration-200 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top Header */}
        <div>
          <div className="h-20 px-6 border-b border-cream-400 flex items-center justify-between">
            <NavLink to="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-brand-blue text-white flex items-center justify-center shadow-sm">
                <Recycle size={22} className="text-amber-500" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-brand-blue font-sans">
                  eCollect<span className="text-amber-500">-Go</span>
                </span>
                <span className="text-[10px] tracking-wider text-brand-muted font-bold uppercase">
                  Verified Circular Platform
                </span>
              </div>
            </NavLink>

            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 text-brand-slate hover:text-brand-navy rounded-full hover:bg-cream-100"
            >
              <X size={18} />
            </button>
          </div>

          {/* Role Pill Banner */}
          <div className="px-5 py-3 border-b border-cream-300 bg-cream-50 flex items-center justify-between">
            <span className={`text-[11px] px-3 py-0.5 rounded-full ${theme.badgeColor}`}>
              {theme.badge}
            </span>

            {import.meta.env.VITE_DEMO_MODE === 'true' && (
              <button
                type="button"
                onClick={onOpenRoleModal}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 hover:text-amber-900 hover:underline"
                title="Switch demo persona"
              >
                <Sparkles size={12} /> Switch Role
              </button>
            )}
          </div>

          {/* Nav List */}
          <nav className="p-4 space-y-1.5 overflow-y-auto max-h-[calc(100vh-250px)]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => onClose && onClose()}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-bold transition-all duration-150 ${
                    isActive
                      ? theme.activeBg
                      : 'text-brand-darkSlate hover:text-brand-navy hover:bg-cream-100'
                  }`}
                >
                  <Icon
                    size={18}
                    className={`shrink-0 ${
                      isActive ? 'text-inherit' : 'text-brand-muted'
                    }`}
                  />
                  <span className="truncate">{item.name}</span>
                  {item.highlight && !isActive && (
                    <span className="ml-auto w-2 h-2 rounded-full bg-amber-500" />
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom User Area */}
        <div className="p-4 border-t border-cream-400 bg-cream-50">
          <div className="p-3 rounded-2xl bg-white border border-cream-400 flex items-center justify-between gap-2 shadow-2xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <UserAvatar
                name={user?.name}
                className="w-9 h-9 border border-cream-400 shrink-0"
              />
              <div className="min-w-0">
                <div className="text-xs font-bold text-brand-navy truncate">
                  {user?.name || 'Sarah Chen'}
                </div>
                <div className="text-[11px] text-brand-muted truncate">
                  {user?.email || 'user@ecollect.go'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="p-1.5 text-brand-muted hover:text-red-700 hover:bg-red-50 rounded-full transition-colors shrink-0"
              title="Sign Out"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
