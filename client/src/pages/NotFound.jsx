import React from 'react';
import { Link } from 'react-router-dom';
import { Recycle, ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-3xl bg-pastel-amber/40 border border-brand-amber/30 text-brand-navy flex items-center justify-center mb-6 shadow-sm">
        <Recycle size={32} className="text-brand-amber" />
      </div>

      <div className="text-6xl sm:text-7xl font-display font-black text-brand-navy mb-2 tracking-tight">
        404
      </div>

      <h1 className="text-2xl sm:text-3xl font-black text-brand-navy mb-3 tracking-tight">
        Page Not Found
      </h1>

      <p className="text-sm text-brand-slate max-w-md leading-relaxed mb-8">
        The destination you are attempting to reach does not exist or may have been relocated within our circular network.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link to="/" className="btn-primary text-xs py-3 px-7 shadow-btn-3d">
          <Home size={15} /> Back to Home
        </Link>
        <Link to="/user/dashboard" className="btn-secondary text-xs py-3 px-6">
          Citizen Portal
        </Link>
      </div>
    </div>
  );
}
