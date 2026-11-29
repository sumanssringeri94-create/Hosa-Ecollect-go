import React from 'react';
import { Link } from 'react-router-dom';
import {
  Recycle,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Globe,
  ShieldCheck,
  Heart,
  CheckCircle2,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white border-t border-brand-navy pt-16 pb-12">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-white/15">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white text-brand-blue flex items-center justify-center shadow-md">
                <Recycle size={22} className="text-amber-500" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white font-sans">
                eCollect<span className="text-amber-500">-Go</span>
              </span>
            </Link>

            <p className="text-[15px] text-cream-200/90 leading-relaxed max-w-sm">
              Connecting conscious citizens, authorized recycling facilities, and zero-emission logistics fleets under an automated, verifiable circular chain-of-custody protocol.
            </p>

            {/* Statutory & UN SDG Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs text-cream-100 font-bold">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                CPCB & SPCB Authorized
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs text-cream-100 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                UN SDG 12: Circular Economy
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-amber-500">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-cream-200/80 font-medium">
              <li>
                <Link to="/how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/e-waste-guide" className="hover:text-white transition-colors">
                  E-Waste Taxonomy Guide
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About eCollect-Go
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Portal Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Ecosystem Portals */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-amber-500">
              Ecosystem Portals
            </h4>
            <ul className="space-y-2 text-sm text-cream-200/80 font-medium">
              <li>
                <Link to="/user/dashboard" className="hover:text-white transition-colors">
                  Citizen Portal
                </Link>
              </li>
              <li>
                <Link to="/admin/dashboard" className="hover:text-white transition-colors">
                  Admin Control Tower
                </Link>
              </li>
              <li>
                <Link to="/recycler/dashboard" className="hover:text-white transition-colors">
                  Recycling Facility
                </Link>
              </li>
              <li>
                <Link to="/logistics/dashboard" className="hover:text-white transition-colors">
                  Logistics EV Fleet
                </Link>
              </li>
              <li>
                <Link to="/user/schedule" className="hover:text-white transition-colors">
                  Schedule Doorstep Pickup
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-amber-500">
              Operations Center
            </h4>
            <div className="space-y-2.5 text-xs text-cream-200/80">
              <div className="flex items-start gap-2">
                <MapPin size={15} className="text-amber-500 shrink-0 mt-0.5" />
                <span>Indiranagar Central Hub, Bengaluru, Karnataka 560038</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={15} className="text-amber-500 shrink-0" />
                <span>operations@ecollectgo.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={15} className="text-amber-500 shrink-0" />
                <span>+91 99999 00000</span>
              </div>
              <div className="pt-2 text-[11px] text-cream-300/70">
                Mon - Sat: 8:00 AM - 7:00 PM IST
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-300/60 font-medium">
          <p>
            © {new Date().getFullYear()} eCollect-Go Technologies Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span className="hover:text-cream-100 cursor-pointer transition-colors">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-cream-100 cursor-pointer transition-colors">Terms of Dispatch</span>
            <span>•</span>
            <span className="hover:text-cream-100 cursor-pointer transition-colors">Statutory Disclosures</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
