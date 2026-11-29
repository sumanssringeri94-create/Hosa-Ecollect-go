import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { INITIAL_CATEGORIES } from '../../data/mockData';
import {
  CheckCircle,
  XCircle,
  Search,
  ArrowRight,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';

export default function EWasteGuide() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = INITIAL_CATEGORIES.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.recoverableMaterials.some((m) => m.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const ACCEPTED_ITEMS = [
    'Laptops, MacBooks, Chromebooks, Ultrabooks',
    'Desktop Towers, Servers, Workstations, Motherboards',
    'Smartphones, Feature Phones, Landline Phones, Walkie-talkies',
    'iPads, Android Tablets, Kindle E-readers',
    'Monitors, LCD/LED Screens, Television displays',
    'Keyboards, Mice, Webcams, Headsets, External HDDs',
    'Power Adapters, Charging Bricks, USB Cords, HDMI Cables',
    'UPS Battery Backup Units, Power Banks, Laptop Batteries',
    'Printers, Scanners, WiFi Routers, Modems, Switches',
  ];

  const RESTRICTED_ITEMS = [
    'Leaking car batteries without secondary acid containment',
    'Unenclosed, broken mercury fluorescent tube lamps (CFLs)',
    'Radioactive smoke detectors with americium chambers',
    'Bio-medical diagnostic machines containing biohazard residues',
    'Large white goods / Freon refrigerators (Contact municipal bulky service)',
  ];

  return (
    <div className="space-y-16 py-12 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-white border border-cream-400 px-4 py-1.5 shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-blue font-sans">
            Comprehensive Recycling Reference
          </span>
        </div>
        <h1 className="shichida-h1">
          The eCollect-Go E-Waste Guide
        </h1>
        <p className="text-brand-slate text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
          Learn what electronic items qualify for doorstep pickup, how to securely wipe your data, and how to safely prepare batteries.
        </p>
      </div>

      {/* Accepted vs Restricted Dual Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Accepted */}
        <div className="card p-8 bg-white border border-pastel-sageBorder rounded-[28px] shadow-card space-y-4">
          <div className="flex items-center gap-3 text-emerald-900">
            <div className="w-10 h-10 rounded-2xl bg-pastel-sage text-emerald-900 flex items-center justify-center border border-pastel-sageBorder">
              <CheckCircle size={22} />
            </div>
            <h3 className="text-xl font-extrabold text-brand-navy font-sans">Accepted for Doorstep Pickup</h3>
          </div>
          <p className="text-xs text-brand-slate">
            All items below qualify for domestic doorstep collection and certified closed-loop recycling.
          </p>
          <ul className="space-y-2.5 text-xs text-brand-slate pt-3 border-t border-cream-300">
            {ACCEPTED_ITEMS.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="text-emerald-700 font-extrabold">✓</span>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Restricted */}
        <div className="card p-8 bg-white border border-red-200 rounded-[28px] shadow-card space-y-4">
          <div className="flex items-center gap-3 text-red-700">
            <div className="w-10 h-10 rounded-2xl bg-red-50 text-red-700 flex items-center justify-center border border-red-200">
              <XCircle size={22} />
            </div>
            <h3 className="text-xl font-extrabold text-brand-navy font-sans">Excluded & Special Handling Items</h3>
          </div>
          <p className="text-xs text-brand-slate">
            Items requiring hazardous materials protocol or municipal large-appliance disposal.
          </p>
          <ul className="space-y-2.5 text-xs text-brand-slate pt-3 border-t border-cream-300">
            {RESTRICTED_ITEMS.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="text-red-600 font-bold">✕</span>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3 Step Device Prep Guide */}
      <div className="card p-8 sm:p-10 bg-white border border-cream-400 rounded-[32px] shadow-card space-y-6">
        <div>
          <span className="shichida-eyebrow block mb-1">Step-by-Step Instructions</span>
          <h2 className="shichida-h2">
            How to Prepare Your Devices Before Collection
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-pastel-blue rounded-[24px] border border-pastel-blueBorder space-y-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white text-brand-blue flex items-center justify-center font-extrabold font-sans text-lg shadow-xs">
              1
            </div>
            <h4 className="text-base font-extrabold text-brand-navy font-sans">Backup & Wipe Data</h4>
            <p className="text-xs text-brand-slate leading-relaxed">
              Back up your personal files to the cloud. Log out of iCloud/Google accounts and perform a factory reset.
            </p>
          </div>

          <div className="p-6 bg-pastel-amber rounded-[24px] border border-pastel-amberBorder space-y-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white text-amber-900 flex items-center justify-center font-extrabold font-sans text-lg shadow-xs">
              2
            </div>
            <h4 className="text-base font-extrabold text-brand-navy font-sans">Tape Battery Terminals</h4>
            <p className="text-xs text-brand-slate leading-relaxed">
              For loose lithium or power cells, place electrical tape across the copper terminals to prevent short-circuits.
            </p>
          </div>

          <div className="p-6 bg-pastel-sage rounded-[24px] border border-pastel-sageBorder space-y-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white text-emerald-900 flex items-center justify-center font-extrabold font-sans text-lg shadow-xs">
              3
            </div>
            <h4 className="text-base font-extrabold text-brand-navy font-sans">Bundle Accessories</h4>
            <p className="text-xs text-brand-slate leading-relaxed">
              Keep power adapters, cables, and remotes in a small box or bag ready for the courier handoff.
            </p>
          </div>
        </div>
      </div>

      {/* Category Directory with Search */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-blue font-sans tracking-tight">
              Detailed Stream Directory
            </h3>
            <p className="text-xs text-brand-slate mt-1">
              Explore recoverable material grades and handling requirements.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted" />
            <input
              type="text"
              placeholder="Search category or material..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-9"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => (
            <div
              key={cat.id}
              className="card p-7 bg-white border border-cream-400 rounded-[28px] shadow-card flex flex-col justify-between card-hover"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="badge badge-sand text-[10px] font-extrabold">{cat.hazardRating} Hazard</span>
                  <span className="text-[11px] text-brand-muted font-bold">{cat.averageWeight}</span>
                </div>

                <h4 className="text-lg font-extrabold text-brand-navy font-sans">{cat.name}</h4>
                <p className="text-xs text-brand-slate leading-relaxed">{cat.description}</p>

                <div className="pt-2">
                  <span className="text-[11px] font-extrabold text-brand-darkSlate uppercase tracking-wider block mb-1.5">
                    Recoverable Fractions:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {cat.recoverableMaterials.map((m) => (
                      <span key={m} className="px-2.5 py-0.5 rounded-lg bg-cream-100 text-brand-navy text-[10px] font-bold border border-cream-300">
                        ✓ {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-cream-300 flex items-center justify-between">
                <span className="text-xs text-brand-muted italic truncate max-w-[180px]">{cat.disposalTip}</span>
                <Link to="/schedule" className="text-xs font-extrabold text-brand-blue hover:text-amber-600 transition-colors shrink-0">
                  Schedule →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
