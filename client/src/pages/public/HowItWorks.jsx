import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  ShieldCheck,
  Truck,
  RotateCw,
  Award,
  ArrowRight,
  Boxes,
  Sparkles,
  Check,
} from 'lucide-react';

export default function HowItWorks() {
  const STAGES = [
    {
      num: '01',
      title: 'Digital Pickup Request',
      subtitle: 'Schedule in under 2 minutes',
      desc: 'Specify the electronic category, estimate quantity or weight, note condition, and pick a preferred date & time window. You can optionally upload a photo for accurate categorization.',
      icon: Calendar,
      deliverable: 'Instant ECG Request ID & live manifest tracking link',
    },
    {
      num: '02',
      title: 'Admin Verification & Allocation',
      subtitle: 'Controlled chain of custody',
      desc: 'Our platform administrator inspects the e-waste manifest. Hazardous elements (such as swollen batteries or CRTs) are flagged for specialized handling before pairing with a certified recycler.',
      icon: ShieldCheck,
      deliverable: 'Authorized recycler & designated EV courier paired',
    },
    {
      num: '03',
      title: 'Zero-Emission Doorstep Collection',
      subtitle: 'Clean transport to facility',
      desc: 'A verified logistics driver arrives during your chosen slot. The driver scans your digital OTP, verifies the items, places them in shock-absorbing containment bins, and transports them to the processing lab.',
      icon: Truck,
      deliverable: 'Custody handoff receipt & digital driver verification',
    },
    {
      num: '04',
      title: 'Intake & Dismantling',
      subtitle: 'Component-level separation',
      desc: 'At the ISO 14001 facility, items are weighed on calibrated digital scales. Skilled technicians manually disconnect lithium-ion batteries, copper heat pipes, memory modules, and aluminum chassis.',
      icon: Boxes,
      deliverable: 'Scale gross vs tare audit log & hazardous neutralization',
    },
    {
      num: '05',
      title: 'Precious Metals & Plastics Recovery',
      subtitle: 'Hydrometallurgy without smoke',
      desc: 'Circuit boards undergo hydrometallurgical leaching to separate 99.9% pure gold, palladium, and copper. High-impact polymers are granulated into pellets for injection molding.',
      icon: RotateCw,
      deliverable: 'Secondary raw materials ledger & 0% landfill disposal',
    },
    {
      num: '06',
      title: 'Green Certificate Issuance',
      subtitle: 'Quantifiable environmental impact',
      desc: 'Upon completion, a tamper-proof digital Recycling Certificate is minted for the user. It quantifies exact grams of metals saved, CO₂ emissions prevented, and tree-equivalents planted.',
      icon: Award,
      deliverable: 'Official Certificate with QR verification',
    },
  ];

  return (
    <div className="space-y-20 py-12 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-white border border-cream-400 px-4 py-1.5 shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-blue font-sans">
            Platform Architecture & Workflow
          </span>
        </div>
        <h1 className="shichida-h1">
          How eCollect-Go Operates
        </h1>
        <p className="text-brand-slate text-base sm:text-lg leading-relaxed">
          From doorstep pickup to secondary raw material recovery — discover the audited six-stage custody chain powering our circular platform.
        </p>
      </div>

      {/* 6 Stages Timeline */}
      <div className="space-y-6 max-w-5xl mx-auto">
        {STAGES.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.num}
              className="card p-7 sm:p-9 bg-white border border-cream-400 rounded-[28px] flex flex-col md:flex-row items-start gap-8 card-hover shadow-card"
            >
              <div className="flex md:flex-col items-center justify-between w-full md:w-28 shrink-0 pb-4 md:pb-0 border-b md:border-b-0 md:border-r border-cream-300">
                <span className="text-4xl font-extrabold font-sans text-amber-500">
                  {s.num}
                </span>
                <div className="w-12 h-12 rounded-2xl bg-pastel-blue text-brand-blue flex items-center justify-center border border-pastel-blueBorder shadow-xs">
                  <Icon size={24} />
                </div>
              </div>

              <div className="flex-1 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-brand-navy font-sans">
                    {s.title}
                  </h3>
                  <span className="text-xs font-bold text-amber-800 bg-pastel-amber px-3 py-1 rounded-full border border-pastel-amberBorder self-start sm:self-auto">
                    {s.subtitle}
                  </span>
                </div>

                <p className="text-sm text-brand-slate leading-relaxed">
                  {s.desc}
                </p>

                <div className="p-3.5 rounded-2xl bg-cream-50 border border-cream-300 text-xs font-medium text-brand-darkSlate flex items-start gap-2.5">
                  <Sparkles size={16} className="text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold text-brand-navy">Statutory Deliverable: </span>
                    {s.deliverable}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="text-center pt-8">
        <Link
          to="/schedule"
          className="btn-primary text-base py-3.5 px-8 shadow-btn-3d"
        >
          Schedule Your Doorstep Pickup <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
