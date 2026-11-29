import React from 'react';
import { Link } from 'react-router-dom';
import {
  Recycle,
  Leaf,
  ShieldCheck,
  Globe2,
  Users,
  Award,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

export default function About() {
  return (
    <div className="space-y-24 py-12 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-white border border-cream-400 px-4 py-1.5 shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-blue font-sans">
            About eCollect-Go
          </span>
        </div>
        <h1 className="shichida-h1">
          Rooted in Nature. <br />
          Engineered for <span className="text-amber-600">Circular Tech.</span>
        </h1>
        <p className="text-brand-slate text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
          We believe electronic devices are not disposable trash, but reservoirs of the Earth’s most precious minerals. Our mission is to close the loop on e-waste forever.
        </p>
      </div>

      {/* Philosophy / Story Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="shichida-eyebrow">
            Our Core Manifesto
          </span>
          <h2 className="shichida-h2">
            Bridging the Chasm Between High Technology and Ecological Harmony
          </h2>
          <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
            Every year, millions of smartphones, notebooks, and batteries are stashed in drawers or tossed into municipal landfills. Meanwhile, pristine ecosystems are destroyed to mine fresh lithium, cobalt, and gold.
          </p>
          <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
            eCollect-Go was built to invert this paradigm. By providing friction-free doorstep pickups, digital transparency, and strict chains of custody, we turn households and enterprises into active mineral conservationists.
          </p>

          <div className="pt-2 grid grid-cols-2 gap-4">
            <div className="p-5 rounded-[22px] bg-white border border-cream-400 shadow-sm">
              <div className="text-2xl font-extrabold text-brand-blue font-sans">Zero Landfill</div>
              <p className="text-xs text-brand-slate mt-1">100% of non-recyclables safely neutralized.</p>
            </div>
            <div className="p-5 rounded-[22px] bg-white border border-cream-400 shadow-sm">
              <div className="text-2xl font-extrabold text-amber-600 font-sans">Transparent</div>
              <p className="text-xs text-brand-slate mt-1">Full digital provenance on every gram recovered.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-[36px] overflow-hidden border-2 border-cream-400 shadow-2xl bg-cream-200 aspect-[4/3] relative">
            <img
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80"
              alt="Sustainable ecology and technology"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white text-xs leading-relaxed">
              <span className="font-extrabold block text-sm mb-1 text-amber-400">Cradle-to-Cradle Stewardship</span>
              Treating end-of-life electronics as the primary feedstocks for tomorrow’s clean technology supply chains.
            </div>
          </div>
        </div>
      </div>

      {/* 4 Pillars */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="shichida-eyebrow">
            Guiding Philosophy
          </span>
          <h2 className="shichida-h2">
            Our Four Non-Negotiable Pillars
          </h2>
          <p className="text-sm text-brand-slate">
            Built on operational integrity, regulatory compliance, and community action.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Radical Provenance',
              desc: 'From the moment a device is handed to a courier, its serial weight and custody are permanently recorded on tamper-proof manifests.',
              icon: ShieldCheck,
              tint: 'bg-pastel-blue border-pastel-blueBorder',
            },
            {
              title: 'Clean Fleet Logistics',
              desc: 'Urban collections are executed exclusively through electric delivery vans and zero-emission transit units.',
              icon: Leaf,
              tint: 'bg-pastel-sage border-pastel-sageBorder',
            },
            {
              title: 'Hydrometallurgical Assay',
              desc: 'State-of-the-art chemical separation ensuring zero smoke, zero slag, and maximum extraction of scarce strategic minerals.',
              icon: Recycle,
              tint: 'bg-pastel-amber border-pastel-amberBorder',
            },
            {
              title: 'Civic Empowerment',
              desc: 'Rewarding citizens and businesses with transparent carbon offset certificates and verifiable ESG statutory credits.',
              icon: Users,
              tint: 'bg-pastel-lavender border-pastel-lavenderBorder',
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`card p-7 rounded-[28px] border flex flex-col justify-between card-hover ${pillar.tint}`}
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-white text-brand-blue flex items-center justify-center border border-white shadow-xs">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-extrabold text-brand-navy font-sans">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Standards & Certifications */}
      <div className="card p-8 sm:p-12 bg-white border border-cream-400 rounded-[32px] shadow-card">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <span className="shichida-eyebrow">
            Governance & Standards
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy font-sans">
            Certified Environmental Protocols
          </h3>
          <p className="text-sm text-brand-slate">
            All recycling operations strictly adhere to international and statutory mandates.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-5 bg-cream-50 rounded-2xl border border-cream-300">
            <div className="font-extrabold text-brand-navy text-sm font-sans">ISO 14001:2015</div>
            <div className="text-xs text-brand-muted mt-1 font-medium">Environmental Management</div>
          </div>
          <div className="p-5 bg-cream-50 rounded-2xl border border-cream-300">
            <div className="font-extrabold text-brand-navy text-sm font-sans">R2v3 Standard</div>
            <div className="text-xs text-brand-muted mt-1 font-medium">Responsible Recycling</div>
          </div>
          <div className="p-5 bg-cream-50 rounded-2xl border border-cream-300">
            <div className="font-extrabold text-brand-navy text-sm font-sans">NIST 800-88</div>
            <div className="text-xs text-brand-muted mt-1 font-medium">Media Data Sanitization</div>
          </div>
          <div className="p-5 bg-cream-50 rounded-2xl border border-cream-300">
            <div className="font-extrabold text-brand-navy text-sm font-sans">CPCB & SPCB</div>
            <div className="text-xs text-brand-muted mt-1 font-medium">Pollution Board Authorized</div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center pt-4">
        <Link
          to="/schedule"
          className="btn-primary text-base py-3.5 px-8 shadow-btn-3d"
        >
          Book Your Free Doorstep Collection <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
