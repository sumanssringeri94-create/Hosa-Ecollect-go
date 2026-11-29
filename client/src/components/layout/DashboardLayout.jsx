import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import RoleSwitcherModal from './RoleSwitcherModal';
import UserAvatar from '../common/UserAvatar';
import { useAuth } from '../../context/AuthContext';
import { notificationsApi } from '../../api';
import {
  Menu,
  Bell,
  Sparkles,
  Search,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Info,
} from 'lucide-react';

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    let isMounted = true;
    notificationsApi.getNotifications()
      .then((res) => {
        if (isMounted) setNotifications(res.notifications || []);
      })
      .catch(() => {});
    return () => { isMounted = false; };
  }, [user]);

  const unreadCount = notifications.filter((n) => !(n.isRead || n.read)).length;

  return (
    <div className="min-h-screen bg-cream-100 flex">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onOpenRoleModal={() => setRoleModalOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 h-20 bg-white/95 backdrop-blur-md border-b border-cream-400 px-4 sm:px-8 flex items-center justify-between gap-4">
          {/* Left section: mobile hamburger & quick context */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-brand-slate hover:text-brand-navy hover:bg-cream-100 rounded-xl transition-colors"
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            <div className="hidden sm:flex items-center gap-2 text-xs text-brand-muted">
              <span className="font-extrabold text-brand-blue uppercase tracking-wider">
                {user?.role} Portal
              </span>
              <span>/</span>
              <span className="text-brand-slate font-medium truncate max-w-[200px]">
                {user?.companyName || user?.city || 'Central Governance'}
              </span>
            </div>
          </div>

          {/* Right section: switcher, notification, profile */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Quick Demo Switcher Pill */}
            {import.meta.env.VITE_DEMO_MODE === 'true' && (
              <button
                type="button"
                onClick={() => setRoleModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pastel-blue hover:bg-blue-100 text-brand-blue border border-pastel-blueBorder text-xs font-bold transition-all duration-150 shadow-2xs"
              >
                <Sparkles size={13} className="text-amber-600 animate-spin-slow" />
                <span className="hidden sm:inline">Switch Demo Role</span>
                <span className="sm:hidden">Role</span>
              </button>
            )}

            {/* View Public Website Link */}
            <Link
              to="/"
              className="hidden md:inline-flex items-center gap-1.5 text-xs text-brand-slate hover:text-brand-blue px-3 py-1.5 rounded-full hover:bg-cream-100 transition-colors font-bold"
              title="Visit public landing page"
            >
              <span>Public Site</span>
              <ExternalLink size={13} />
            </Link>

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                className="relative p-2.5 text-brand-slate hover:text-brand-blue hover:bg-cream-100 rounded-full transition-colors border border-transparent hover:border-cream-300"
                aria-label="View notifications"
              >
                <Bell size={19} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-amber-500 text-brand-navy rounded-full text-[10px] font-extrabold flex items-center justify-center shadow-xs">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-cream-400 rounded-[24px] shadow-2xl z-50 overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150">
                  <div className="px-5 py-4 border-b border-cream-300 flex items-center justify-between bg-cream-50">
                    <h4 className="text-sm font-extrabold text-brand-navy font-sans">
                      Platform Notifications
                    </h4>
                    {unreadCount > 0 && (
                      <span className="text-[11px] font-bold text-amber-700 bg-pastel-amber px-2.5 py-0.5 rounded-full border border-pastel-amberBorder">
                        {unreadCount} unread
                      </span>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-cream-200">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-xs text-brand-muted">
                        No notifications yet.
                      </div>
                    ) : (
                      notifications.slice(0, 5).map((n) => (
                        <div
                          key={n._id || n.id}
                          className={`p-4 text-xs hover:bg-cream-50 transition-colors ${
                            !(n.isRead || n.read) ? 'bg-pastel-blue/40' : ''
                          }`}
                        >
                          <div className="font-bold text-brand-navy mb-0.5">
                            {n.title || 'System Alert'}
                          </div>
                          <div className="text-brand-slate leading-relaxed">
                            {n.message}
                          </div>
                          <div className="text-[10px] text-brand-muted mt-1 font-mono">
                            {n.createdAt ? new Date(n.createdAt).toLocaleDateString() : 'Just now'}
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="p-3 border-t border-cream-300 bg-cream-50 text-center">
                    <Link
                      to={`/${user?.role || 'user'}/notifications`}
                      onClick={() => setNotifDropdownOpen(false)}
                      className="text-xs font-bold text-brand-blue hover:underline"
                    >
                      View All Notifications →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar & Name */}
            <div className="flex items-center gap-2.5 pl-2 sm:pl-3 border-l border-cream-300">
              <UserAvatar
                name={user?.name}
                className="w-9 h-9 border border-cream-400 shadow-2xs"
              />
              <div className="hidden xl:block text-left">
                <div className="text-xs font-extrabold text-brand-navy truncate max-w-[130px]">
                  {user?.name || 'Authorized User'}
                </div>
                <div className="text-[10px] text-brand-muted uppercase font-bold tracking-wider">
                  {user?.role}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Role Switcher Modal (demo mode only) */}
      {import.meta.env.VITE_DEMO_MODE === 'true' && (
        <RoleSwitcherModal
          isOpen={roleModalOpen}
          onClose={() => setRoleModalOpen(false)}
        />
      )}
    </div>
  );
}
