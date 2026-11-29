import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Recycle,
  ArrowRight,
  ShieldCheck,
  Truck,
  Factory,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  Layers,
  BatteryCharging,
  Laptop,
  Smartphone,
  Tv,
  Award,
  Star,
  Check,
  Building2,
  Play,
  User,
  UserPlus,
  LogIn,
} from 'lucide-react';
import { INITIAL_CATEGORIES } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

export default function Home() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [selectedCategoryTab, setSelectedCategoryTab] = useState(INITIAL_CATEGORIES[0].id);
  const { switchAccount } = useAuth();
  const navigate = useNavigate();

  const activeCategory = INITIAL_CATEGORIES.find((c) => c.id === selectedCategoryTab) || INITIAL_CATEGORIES[0];

  const handleQuickDemo = (role, path) => {
    switchAccount(role);
    navigate(path);
  };

  const FAQS = [
    {
      q: 'Is doorstep pickup really free for household electronics?',
      a: 'Yes. eCollect-Go partners with municipal bodies and authorized recycling consortiums that sponsor zero-emission residential collections for standard household e-waste.',
    },
    {
      q: 'How do you ensure private data on laptops and phones is wiped?',
      a: 'All memory units undergo physical degaussing and shredding in accordance with NIST 800-88 standards at ISO 14001 certified facilities. We also recommend performing a factory reset before handing over your device.',
    },
    {
      q: 'What happens to the toxic substances like mercury and lead?',
      a: 'Hazardous fractions are chemically stabilized in hermetic negative-pressure chambers. Heavy metals like lead and cadmium are hydrometallurgically recovered without landfill runoff.',
    },
    {
      q: 'Can organizations and IT companies schedule bulk batch pickups?',
      a: 'Absolutely. Corporate and enterprise users can log bulk inventory (50kg to 5+ tonnes), receive formal Form-6 manifests, and obtain legally certified green disposal reports.',
    },
    {
      q: 'How are the carbon offset and environmental impact scores calculated?',
      a: 'We calculate avoidance metrics based on life-cycle assessment (LCA) values comparing primary virgin ore mining versus secondary hydrometallurgical extraction.',
    },
  ];

  const TRUST_PARTNERS = [
    { name: 'CPCB Certified', label: 'Central Pollution Control Board' },
    { name: 'ISO 14001', label: 'Environmental Management' },
    { name: 'E-Waste Rules 2022', label: 'Statutory EPR Aligned' },
    { name: 'NIST 800-88', label: 'Media Sanitization Standard' },
    { name: 'Zero Effluent Discharge', label: 'Hydrometallurgical Lab' },
  ];

  const TESTIMONIALS = [
    {
      quote: 'Scheduling was seamless. The electric van arrived at my exact time slot, scanned the barcode manifest, and I received my recycling certificate the next morning.',
      author: 'Priya Sharma',
      role: 'Indiranagar Resident, Bengaluru',
      items: '2 Laptops, 3 Smartphones',
      co2: '14.2 kg CO₂ Saved',
    },
    {
      quote: 'As an IT startup, compliant e-waste decommissioning used to take weeks of paperwork. eCollect-Go delivered formal Form-6 manifests and batch certificates in 48 hours.',
      author: 'Arun Varma',
      role: 'Operations Lead, CloudScale Labs',
      items: '28 Server Units & Monitors',
      co2: '380 kg CO₂ Saved',
    },
  ];

  return (
    <div className="space-y-20 md:space-y-28 pb-20 bg-cream-100">
      {/* ─── 1. HERO SECTION ────────────────────────────────────────── */}
      <section className="relative pt-8 sm:pt-16 pb-12 overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Copy & Actions */}
            <div className="lg:col-span-7 space-y-6">
              {/* Eyebrow Pill Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-cream-400 px-4 py-1.5 shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-blue font-sans">
                  Verified Circular Resource Recovery
                </span>
              </div>

              {/* Shichida-style Headline */}
              <h1 className="shichida-h1">
                Give Old Electronics a Second Life.{' '}
                <span className="text-amber-600 block sm:inline">
                  Right From Your Doorstep.
                </span>
              </h1>

              {/* Lead Paragraph */}
              <p className="text-base sm:text-lg md:text-xl text-brand-slate max-w-xl leading-relaxed font-normal">
                Make responsible e-waste disposal effortless. Book doorstep pickup by electric fleets, verify tamper-proof recycling manifests, and recover valuable secondary metals.
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  to="/schedule"
                  className="btn-primary text-base py-3.5 px-8 shadow-btn-3d"
                >
                  Schedule a Pickup <ArrowRight size={18} />
                </Link>
                <Link
                  to="/how-it-works"
                  className="btn-secondary text-base py-3.5 px-7"
                >
                  <Play size={16} className="text-brand-blue fill-brand-blue/20" />
                  <span>See How It Works</span>
                </Link>
              </div>

              {/* Direct Homepage Authentication Access Bar */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <span className="text-xs font-bold text-brand-slate">New user?</span>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pastel-blue hover:bg-blue-100 text-brand-blue border border-pastel-blueBorder text-xs font-extrabold transition-all shadow-2xs"
                >
                  <UserPlus size={13} />
                  <span>Create Account / Sign Up</span>
                </Link>
                <span className="text-xs text-brand-muted">•</span>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-cream-200 text-brand-navy text-xs font-bold transition-all"
                >
                  <LogIn size={13} className="text-amber-600" />
                  <span>Returning User Sign In</span>
                </Link>
              </div>

              {/* Social Proof & Trust Signal */}
              <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-cream-300 max-w-lg">
                {/* Avatar Circles */}
                <div className="flex -space-x-2">
                  {['SC', 'ER', 'MV', 'RK'].map((initials, i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-pastel-blue text-brand-blue border-2 border-white flex items-center justify-center font-extrabold text-xs shadow-xs"
                    >
                      {initials}
                    </div>
                  ))}
                </div>

                <div>
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} className="fill-amber-500 text-amber-500" />
                    ))}
                    <span className="text-xs font-extrabold text-brand-navy ml-1.5">
                      4.9 / 5.0
                    </span>
                  </div>
                  <p className="text-xs text-brand-slate mt-0.5 font-medium">
                    Over <span className="font-bold text-brand-navy">14,200+ kg</span> diverted with zero landfill runoff
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Frame & Overlapping Badges */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Visual Frame */}
                <div className="rounded-[36px] md:rounded-[42px] overflow-hidden border-2 border-cream-400 shadow-2xl relative bg-cream-200 aspect-[4/5]">
                  <img
                    src="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1200&q=85"
                    alt="Responsible electronics disassembly and recycling"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" />

                  {/* Frame caption */}
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="text-[11px] uppercase font-bold tracking-[0.16em] text-amber-400 block mb-1">
                      Hydrometallurgical Lab
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                      High-precision disassembly recovering 99.9% pure gold, copper, and engineering polymers.
                    </h3>
                  </div>
                </div>

                {/* Overlapping Top-Left Card: Live Dispatch */}
                <div className="absolute -top-5 -left-4 sm:-left-6 bg-white p-4 rounded-[22px] border border-cream-400 shadow-hero-badge flex items-center gap-3.5 max-w-xs animate-bounce-subtle">
                  <div className="w-11 h-11 rounded-2xl bg-pastel-blue text-brand-blue flex items-center justify-center shrink-0 border border-pastel-blueBorder">
                    <Truck size={22} />
                  </div>
                  <div className="text-xs">
                    <span className="font-extrabold text-brand-navy block">EV Fleet Dispatched</span>
                    <span className="text-brand-slate text-[11px] font-medium">Doorstep Pickup • Central Bengaluru</span>
                  </div>
                </div>

                {/* Overlapping Bottom-Right Card: Recovery Stat */}
                <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-brand-blue text-white p-5 rounded-[24px] border border-brand-blue shadow-2xl flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-amber-500 text-brand-navy flex items-center justify-center shrink-0 shadow-sm">
                    <Award size={22} />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-amber-400">94.8% Material Recovery</div>
                    <div className="text-[11px] text-cream-200">Zero-landfill closed loop</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. PARTNER TRUST & REGULATORY ACCREDITATION BAR ───────── */}
      <section className="bg-white border-y border-cream-400 py-8">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-amber-700 shrink-0">
              Statutory Accreditation:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 w-full">
              {TRUST_PARTNERS.map((partner, i) => (
                <div
                  key={i}
                  className="p-3 rounded-2xl bg-cream-50 border border-cream-300 text-center"
                >
                  <div className="text-xs font-extrabold text-brand-navy">
                    {partner.name}
                  </div>
                  <div className="text-[10px] text-brand-muted mt-0.5 font-medium">
                    {partner.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2.5 ECOSYSTEM PORTAL GATEWAY (ALL 4 PORTALS) ─────────── */}
      <section className="bg-cream-100 py-14 border-b border-cream-400">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="shichida-eyebrow justify-center">
              Multi-Tenant Governance
            </span>
            <h2 className="shichida-h2">
              Explore All 4 Circular Portals
            </h2>
            <p className="text-brand-slate text-sm">
              Click any ecosystem portal below to test live operations, custody handoffs, and recycling assay records.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Citizen Portal',
                roleName: 'Priya Sharma (Resident)',
                desc: 'Schedule doorstep collections, track live EV van coordinates, download green certificates.',
                path: '/user/dashboard',
                icon: User,
                badgeBg: 'bg-pastel-blue text-brand-blue border-pastel-blueBorder',
                ctaBg: 'bg-brand-blue text-white hover:bg-blue-900',
              },
              {
                title: 'Admin Tower',
                roleName: 'Platform Administrator',
                desc: 'Approve manifests, assign recycling facilities, oversee citywide compliance metrics.',
                path: '/admin/dashboard',
                icon: ShieldCheck,
                badgeBg: 'bg-pastel-amber text-amber-900 border-pastel-amberBorder',
                ctaBg: 'bg-brand-navy text-white hover:bg-slate-900',
              },
              {
                title: 'Recycling Facility',
                roleName: 'GreenTech Solutions Lab',
                desc: 'Log incoming batch scale weight, hydrometallurgical extraction, recovered pure ingots.',
                path: '/recycler/dashboard',
                icon: Factory,
                badgeBg: 'bg-pastel-sage text-emerald-900 border-pastel-sageBorder',
                ctaBg: 'bg-emerald-800 text-white hover:bg-emerald-900',
              },
              {
                title: 'Logistics Fleet',
                roleName: 'SwiftExpress Logistics',
                desc: 'Receive doorstep route dispatches, verify chain-of-custody, deliver to registered labs.',
                path: '/logistics/dashboard',
                icon: Truck,
                badgeBg: 'bg-pastel-lavender text-purple-900 border-pastel-lavenderBorder',
                ctaBg: 'bg-purple-900 text-white hover:bg-purple-950',
              },
            ].map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="card p-6 bg-white border border-cream-400 rounded-[28px] shadow-card flex flex-col justify-between hover:shadow-xl transition-all duration-200"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-cream-200 text-brand-navy flex items-center justify-center font-bold">
                        <Icon size={22} />
                      </div>
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${p.badgeBg}`}>
                        Live Portal
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-extrabold text-brand-navy font-sans">
                        {p.title}
                      </h3>
                      <span className="text-xs font-semibold text-brand-muted block">
                        {p.roleName}
                      </span>
                    </div>

                    <p className="text-xs text-brand-slate leading-relaxed">
                      {p.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-3 border-t border-cream-300">
                    <Link
                      to={p.path}
                      className={`w-full py-2.5 px-4 rounded-full text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm transition-all ${p.ctaBg}`}
                    >
                      <span>Launch Portal</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick New User Sign Up / Login Banner */}
          <div className="mt-8 p-6 sm:p-7 rounded-[28px] bg-white border border-cream-400 shadow-card flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="space-y-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <h4 className="text-base font-extrabold text-brand-navy font-sans">
                  New to eCollect-Go? Register your profile today.
                </h4>
              </div>
              <p className="text-xs text-brand-slate max-w-xl">
                Create a verified citizen account to schedule doorstep pickups, or onboard as an authorized recycling lab or logistics courier fleet.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <Link
                to="/register"
                className="btn-primary text-xs py-3 px-6 shadow-btn-3d"
              >
                <UserPlus size={15} /> Create Free Account
              </Link>
              <Link
                to="/login"
                className="btn-secondary text-xs py-3 px-5"
              >
                <LogIn size={15} /> Existing User Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. E-WASTE STREAM TAXONOMY CARDS (AGE-STAGE INSPIRATION) ─ */}
      <section className="bg-white py-20 border-b border-cream-400">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="shichida-eyebrow">
                Statutory Regulated Streams
              </span>
              <h2 className="shichida-h2">
                Accepted Equipment Categories
              </h2>
              <p className="text-brand-slate text-base leading-relaxed">
                From personal hand-held devices to enterprise server architectures, every category is classified with precise hazard safety ratings and recoverable fractions.
              </p>
            </div>

            <Link
              to="/e-waste-guide"
              className="btn-secondary text-sm py-2.5 px-6 self-start md:self-auto shrink-0"
            >
              Explore Full Taxonomy →
            </Link>
          </div>

          {/* 4 Pastel-Tinted Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: 'laptops-computers',
                name: 'Laptops & Computers',
                tint: 'bg-pastel-blue border-pastel-blueBorder',
                hazard: 'Medium Hazard',
                hazardColor: 'bg-white text-brand-blue border-pastel-blueBorder',
                weight: '2.5 kg avg',
                desc: 'MacBooks, notebooks, workstations, motherboards, and PC towers.',
                materials: ['99.9% Gold', 'Pure Copper', 'Aluminum'],
                img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80',
              },
              {
                id: 'mobiles-tablets',
                name: 'Mobiles & Tablets',
                tint: 'bg-pastel-amber border-pastel-amberBorder',
                hazard: 'High (Li-Ion)',
                hazardColor: 'bg-white text-amber-900 border-pastel-amberBorder',
                weight: '0.3 kg avg',
                desc: 'Smartphones, feature phones, iPads, e-readers, and wearables.',
                materials: ['Rare Earths', 'Cobalt', 'Silver Traces'],
                img: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80',
              },
              {
                id: 'batteries-power',
                name: 'Batteries & Power Units',
                tint: 'bg-pastel-lavender border-pastel-lavenderBorder',
                hazard: 'Critical Hazard',
                hazardColor: 'bg-white text-purple-900 border-pastel-lavenderBorder',
                weight: '1.2 kg avg',
                desc: 'UPS battery modules, power banks, NiMH cells, and backup packs.',
                materials: ['Lithium', 'Nickel', 'Steel Casing'],
                img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80',
              },
              {
                id: 'monitors-displays',
                name: 'Monitors & Displays',
                tint: 'bg-pastel-sage border-pastel-sageBorder',
                hazard: 'High (CCFL/CRT)',
                hazardColor: 'bg-white text-emerald-900 border-pastel-sageBorder',
                weight: '4.5 kg avg',
                desc: 'LED/LCD monitors, IPS flat panels, drawing tablets, and TV screens.',
                materials: ['Indium Tin Oxide', 'Polycarbonate', 'Frames'],
                img: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=600&q=80',
              },
            ].map((cat) => (
              <div
                key={cat.id}
                className={`card p-6 rounded-[28px] flex flex-col justify-between border card-hover ${cat.tint}`}
              >
                <div className="space-y-4">
                  <div className="h-44 rounded-2xl overflow-hidden border border-white/60 bg-white">
                    <img
                      src={cat.img}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${cat.hazardColor}`}>
                      {cat.hazard}
                    </span>
                    <span className="text-[11px] font-bold text-brand-slate">
                      {cat.weight}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-brand-navy font-sans">
                    {cat.name}
                  </h3>

                  <p className="text-xs text-brand-slate leading-relaxed">
                    {cat.desc}
                  </p>

                  <div>
                    <span className="text-[10px] uppercase font-extrabold text-brand-muted block mb-1.5">
                      Recoverable Fractions:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.materials.map((m) => (
                        <span
                          key={m}
                          className="px-2 py-0.5 rounded-md bg-white/80 text-brand-navy text-[11px] font-bold border border-white"
                        >
                          ✓ {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t border-black/5">
                  <Link
                    to="/schedule"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-blue hover:text-amber-600 transition-colors"
                  >
                    Schedule this stream <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. THE CLOSED-LOOP PROTOCOL (SHICHIDA METHOD INSPIRATION) */}
      <section className="bg-brand-blue text-white py-20 relative overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Photo Frame */}
            <div className="lg:col-span-5">
              <div className="rounded-[34px] overflow-hidden border-2 border-white/20 shadow-2xl relative bg-brand-navy aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80"
                  alt="High-tech metallurgy lab and closed-loop process"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="inline-block px-3 py-1 rounded-full bg-amber-500 text-brand-navy font-extrabold text-xs mb-2">
                    NIST 800-88 Compliant
                  </div>
                  <h4 className="text-base font-bold text-white">
                    Tamper-proof hardware sanitization & closed-loop hydrometallurgy.
                  </h4>
                </div>
              </div>
            </div>

            {/* Right Pillars */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="shichida-eyebrow text-amber-400">
                  Chain-of-Custody Integrity
                </span>
                <h2 className="shichida-h2 text-white">
                  The eCollect-Go Closed-Loop Protocol
                </h2>
                <p className="text-base text-cream-200/90 leading-relaxed max-w-xl">
                  Unlike unregulated informal scrapyards, our platform enforces statutory verification at every transfer point — protecting your data, our soil, and global supply chains.
                </p>
              </div>

              {/* 2x2 Feature Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  {
                    icon: ShieldCheck,
                    title: 'NIST 800-88 Data Shredding',
                    desc: 'Every memory drive undergoes military-grade degaussing and certified serial shredding with verification logs.',
                  },
                  {
                    icon: Factory,
                    title: 'Hydrometallurgical Assay',
                    desc: 'Zero open-pit smelting. Chemical extraction recovers 99.9% pure gold, silver, and copper ingots.',
                  },
                  {
                    icon: Recycle,
                    title: 'Hermetic Neutralization',
                    desc: 'Heavy metals (mercury, cadmium, lead) are stabilized in negative-pressure chambers with zero effluent runoff.',
                  },
                  {
                    icon: Award,
                    title: 'Statutory Digital Manifest',
                    desc: 'Download legally certified Form-6 green recycling certificates detailing exact CO₂ emissions avoided.',
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-6 rounded-[24px] bg-white/10 border border-white/15 backdrop-blur-xs space-y-2.5"
                    >
                      <div className="w-11 h-11 rounded-2xl bg-amber-500 text-brand-navy flex items-center justify-center font-bold">
                        <Icon size={22} />
                      </div>
                      <h4 className="text-base font-extrabold text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs text-cream-200/80 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. SIMPLE 4-STEP PROCESS ──────────────────────────────── */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="shichida-eyebrow">
            Doorstep to Clean Ingot
          </span>
          <h2 className="shichida-h2">
            How eCollect-Go Works
          </h2>
          <p className="text-brand-slate text-base leading-relaxed">
            Booking your electronics collection takes under two minutes. Here is what happens from dispatch to certificate generation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Schedule in 2 Mins',
              desc: 'Select device categories, enter pickup address, and select a convenient time window.',
              icon: Laptop,
            },
            {
              step: '02',
              title: 'Admin Verification',
              desc: 'Governance checks equipment safety and allocates certified recyclers & nearby EV drivers.',
              icon: ShieldCheck,
            },
            {
              step: '03',
              title: 'Zero-Emission Pickup',
              desc: 'Electric courier collects items from your doorstep with digital barcode manifest sign-off.',
              icon: Truck,
            },
            {
              step: '04',
              title: 'Circular Recovery',
              desc: 'Secondary metals enter supply chains; you receive eco-points and verified recycling proof.',
              icon: Award,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="card p-7 rounded-[28px] border border-cream-400 bg-white flex flex-col justify-between card-hover relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-pastel-blue text-brand-blue flex items-center justify-center font-bold border border-pastel-blueBorder shadow-xs">
                      <Icon size={24} />
                    </div>
                    <span className="font-sans text-3xl font-extrabold text-amber-500/80">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-brand-navy mb-2 font-sans">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-5 mt-4 border-t border-cream-300 text-xs font-bold text-brand-blue">
                  Phase {item.step} of 04
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── 6. CITIZEN & ENTERPRISE TESTIMONIALS ──────────────────── */}
      <section className="bg-cream-200/50 border-y border-cream-400 py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="shichida-eyebrow">
              Citizen & Enterprise Stories
            </span>
            <h2 className="shichida-h2">
              Loved by Eco-Conscious Leaders
            </h2>
            <p className="text-brand-slate text-base">
              Real feedback from households and commercial operations managing their electronic assets sustainably.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="card p-8 md:p-10 rounded-[28px] bg-white border border-cream-400 shadow-card flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={17} className="fill-amber-500 text-amber-500" />
                    ))}
                  </div>

                  <p className="text-base sm:text-lg font-medium text-brand-navy leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-cream-300 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-extrabold text-brand-navy">
                      {t.author}
                    </h4>
                    <p className="text-xs text-brand-muted">
                      {t.role}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-800 bg-pastel-sage px-2.5 py-1 rounded-full border border-pastel-sageBorder">
                      {t.co2}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. FAQ ACCORDION ───────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <span className="shichida-eyebrow">
            Clarifications & Guidance
          </span>
          <h2 className="shichida-h2">
            Frequently Asked Questions
          </h2>
          <p className="text-brand-slate text-sm">
            Everything you need to know about our certified e-waste recycling lifecycle.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className="card bg-white border border-cream-400 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-brand-navy hover:text-brand-blue transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-brand-muted transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-brand-blue' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-brand-slate leading-relaxed border-t border-cream-300 pt-3.5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── 8. PRE-FOOTER GOLDEN CTA BANNER ───────────────────────── */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] md:rounded-[40px] bg-amber-500 text-brand-navy p-8 sm:p-14 relative overflow-hidden shadow-2xl border border-amber-600">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-navy/80 block">
                Zero Landfill Guarantee
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-brand-navy font-sans">
                Ready to Clear Your Tech Clutter Responsibly?
              </h2>

              <p className="text-sm sm:text-base text-brand-navy/90 leading-relaxed font-medium">
                Book a doorstep pickup in under two minutes. Whether you have an old smartphone in a drawer or enterprise hardware in a facility, we make circular recovery effortless.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <Link
                to="/schedule"
                className="btn-dark text-base py-4 px-8 justify-center shadow-lg"
              >
                Schedule Free Pickup <ArrowRight size={18} />
              </Link>
              <Link
                to="/e-waste-guide"
                className="btn-secondary text-base py-4 px-6 justify-center"
              >
                Taxonomy Guide
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
