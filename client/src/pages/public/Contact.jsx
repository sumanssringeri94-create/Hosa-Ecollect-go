import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  CheckCircle,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'Household Collection',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setSubmitted(true);
    toast.success('Your message has been received! Our support coordinator will respond within 24 hours.');
  };

  return (
    <div className="space-y-16 py-12 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-white border border-cream-400 px-4 py-1.5 shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-blue font-sans">
            Get in Touch
          </span>
        </div>
        <h1 className="shichida-h1">
          Contact Our Circular Team
        </h1>
        <p className="text-brand-slate text-base leading-relaxed">
          Questions about corporate e-waste manifests, authorized recycler onboarding, or doorstep logistics? We are here to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Contact Form Card */}
        <div className="lg:col-span-7">
          <div className="card p-8 sm:p-10 bg-white border border-cream-400 rounded-[28px] shadow-card">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-pastel-sage text-emerald-900 border border-pastel-sageBorder flex items-center justify-center mx-auto">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-2xl font-extrabold text-brand-navy font-sans">Thank You!</h3>
                <p className="text-sm text-brand-slate max-w-md mx-auto leading-relaxed">
                  Your inquiry has been submitted. Reference Ticket <span className="font-mono font-bold text-brand-blue">#SUP-4091</span>. Our support team will reach out via email shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', inquiryType: 'Household Collection', message: '' });
                  }}
                  className="btn-secondary text-xs mt-3"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Suman S."
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="label">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. suman@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="label">Nature of Inquiry</label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="input"
                    >
                      <option>Household Pickup Support</option>
                      <option>Enterprise Corporate Batch Collection</option>
                      <option>Recycler Facility Onboarding</option>
                      <option>Logistics Fleet Partnership</option>
                      <option>Media & ESG Inquiries</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="label">Your Message *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe your query, approximate quantity or equipment specifics..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="input resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-3.5 justify-center text-base shadow-btn-3d"
                >
                  <Send size={16} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Contact Info & Map Placeholder */}
        <div className="lg:col-span-5 space-y-6">
          <div className="card p-7 bg-white border border-cream-400 rounded-[28px] shadow-card space-y-4">
            <h3 className="text-xl font-extrabold text-brand-navy font-sans pb-2 border-b border-cream-300">
              Operations Center
            </h3>

            <div className="space-y-4 text-xs text-brand-slate">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-pastel-blue text-brand-blue flex items-center justify-center shrink-0 border border-pastel-blueBorder">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="font-extrabold text-brand-navy text-sm block">Central Logistics Hub</span>
                  <span className="text-brand-slate leading-relaxed">Indiranagar Sector 4, Bengaluru, Karnataka 560038</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-pastel-amber text-amber-900 flex items-center justify-center shrink-0 border border-pastel-amberBorder">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="font-extrabold text-brand-navy text-sm block">Toll-Free Dispatch Desk</span>
                  <span className="text-brand-slate leading-relaxed">+91 99999 00000 (Mon - Sat, 8am - 7pm IST)</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-pastel-sage text-emerald-900 flex items-center justify-center shrink-0 border border-pastel-sageBorder">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="font-extrabold text-brand-navy text-sm block">Direct Email Provison</span>
                  <span className="text-brand-slate leading-relaxed">operations@ecollectgo.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder Card */}
          <div className="card p-7 bg-white border border-cream-400 rounded-[28px] shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-brand-navy uppercase tracking-wider">
                Service Zone Hubs
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pastel-sage text-emerald-900 border border-pastel-sageBorder text-[10px] font-extrabold">
                Active Nodes
              </span>
            </div>

            <div className="h-44 rounded-2xl bg-cream-200/60 border border-cream-300 relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#C9D1DC_1px,transparent_1px)] [background-size:16px_16px] opacity-70" />

              <div className="relative text-center p-4">
                <div className="w-10 h-10 rounded-full bg-brand-blue text-white flex items-center justify-center mx-auto mb-2 shadow-md animate-pulse">
                  <MapPin size={20} className="text-amber-400" />
                </div>
                <div className="text-xs font-extrabold text-brand-navy">Bengaluru Metropolitan Cluster</div>
                <div className="text-[11px] text-brand-muted">6 Certified Recycler Nodes • 14 Fleet Waypoints</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
