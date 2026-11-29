import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Recycle,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Calendar,
  Layers,
  Info,
  Phone,
  UserPlus,
  LogIn,
} from 'lucide-react';
import RoleSwitcherModal from './RoleSwitcherModal';

const NAV_LINKS = [
  { name: 'Home', path: '/', id: '01' },
  { name: 'How It Works', path: '/how-it-works', id: '02' },
  { name: 'About', path: '/about', id: '03' },
  { name: 'E-Waste Guide', path: '/e-waste-guide', id: '04' },
  { name: 'Contact', path: '/contact', id: '05' },
];

export default function PublicNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const location = useLocation();
  const { user, isAuthenticated, getDashboardPath } = useAuth();

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-cream-400 transition-all">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[76px] md:h-[88px]">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-2xl bg-brand-blue text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200">
                <Recycle size={24} className="text-amber-500" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-extrabold tracking-tight text-brand-blue font-sans">
                  eCollect<span className="text-amber-500 font-extrabold">-Go</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-brand-muted font-bold -mt-0.5">
                  Circular Recycling
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-3.5 py-2 text-[14px] xl:text-[15px] font-bold transition-all duration-150 ${
                      isActive
                        ? 'text-brand-blue font-extrabold'
                        : 'text-brand-darkSlate hover:text-brand-blue'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-[3px] rounded-full bg-amber-500" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Right CTAs */}
            <div className="hidden md:flex items-center gap-3">
              {/* Demo Role Switcher Pill (only in demo mode) */}
              {import.meta.env.VITE_DEMO_MODE === 'true' && (
                <button
                  type="button"
                  onClick={() => setRoleModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pastel-blue hover:bg-blue-100 text-brand-blue border border-pastel-blueBorder text-xs font-bold transition-all duration-150 shadow-2xs"
                  title="Switch between User, Admin, Recycler and Logistics Demo Accounts"
                >
                  <Sparkles size={13} className="text-amber-600 animate-spin-slow" />
                  <span>Demo Switcher</span>
                  {user && (
                    <span className="ml-1 px-1.5 py-0.2 bg-white rounded-md text-[10px] text-brand-blue font-extrabold border border-pastel-blueBorder">
                      {user.role}
                    </span>
                  )}
                </button>
              )}

              {isAuthenticated ? (
                <Link
                  to={getDashboardPath()}
                  className="btn-primary text-sm py-2.5 px-6 shadow-btn-3d-sm"
                >
                  Go to Dashboard <ArrowRight size={15} />
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-darkSlate hover:text-brand-blue px-3 py-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <LogIn size={15} className="text-amber-600 shrink-0" />
                    <span>Sign In</span>
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-pastel-blue hover:bg-blue-100 text-brand-blue border border-pastel-blueBorder text-xs font-extrabold transition-all shadow-2xs whitespace-nowrap shrink-0"
                  >
                    <UserPlus size={14} className="shrink-0" />
                    <span>Sign Up</span>
                  </Link>
                  <Link
                    to="/schedule"
                    className="btn-primary text-sm py-2.5 px-5 shadow-btn-3d-sm whitespace-nowrap shrink-0"
                  >
                    Schedule Pickup <ArrowRight size={15} />
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex lg:hidden items-center gap-2">
              {import.meta.env.VITE_DEMO_MODE === 'true' && (
                <button
                  type="button"
                  onClick={() => setRoleModalOpen(true)}
                  className="px-2.5 py-1.5 rounded-full bg-pastel-blue text-brand-blue text-xs font-extrabold border border-pastel-blueBorder"
                >
                  Portals
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-10 h-10 rounded-full bg-cream-100 hover:bg-cream-200 text-brand-blue flex items-center justify-center transition-colors border border-cream-400"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-cream-400 bg-white px-5 pt-4 pb-7 space-y-4 shadow-xl animate-in slide-in-from-top-2 duration-200">
            <div className="flex items-center justify-between pb-2 border-b border-cream-300">
              <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-amber-600">
                Explore eCollect-Go
              </span>
              <span className="font-handwritten text-sm text-brand-muted">
                Where shall we go?
              </span>
            </div>

            <div className="flex flex-col space-y-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-[15px] font-bold transition-colors ${
                      isActive
                        ? 'bg-brand-blue text-white shadow-sm'
                        : 'text-brand-darkSlate hover:bg-cream-100'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-mono ${
                        isActive
                          ? 'bg-amber-500 text-brand-navy'
                          : 'bg-cream-200 text-brand-slate'
                      }`}
                    >
                      {link.id}
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="pt-3 border-t border-cream-300 flex flex-col gap-2.5">
              {isAuthenticated ? (
                <Link
                  to={getDashboardPath()}
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-primary w-full text-center py-3 text-sm"
                >
                  Enter {user.role.toUpperCase()} Dashboard
                </Link>
              ) : (
                <div className="flex flex-col gap-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="btn-secondary text-center py-2.5 text-xs font-bold justify-center"
                    >
                      <LogIn size={13} /> Sign In
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-pastel-blue text-brand-blue border border-pastel-blueBorder text-xs font-extrabold"
                    >
                      <UserPlus size={13} /> Sign Up
                    </Link>
                  </div>
                  <Link
                    to="/schedule"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-primary text-center py-3 text-sm font-extrabold justify-center"
                  >
                    Schedule Free Pickup <ArrowRight size={15} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Role Switcher Modal (demo mode only) */}
      {import.meta.env.VITE_DEMO_MODE === 'true' && (
        <RoleSwitcherModal
          isOpen={roleModalOpen}
          onClose={() => setRoleModalOpen(false)}
        />
      )}
    </>
  );
}
