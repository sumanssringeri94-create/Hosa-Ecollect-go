import React from 'react';
import { PackageOpen } from 'lucide-react';

export default function EmptyState({
  icon: Icon = PackageOpen,
  title = 'No records found',
  description = 'There are currently no items matching your criteria in the system.',
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <div
      className={`card p-10 md:p-12 flex flex-col items-center justify-center text-center max-w-lg mx-auto rounded-[28px] ${className}`}
    >
      <div className="w-16 h-16 rounded-[22px] bg-pastel-blue border border-pastel-blueBorder flex items-center justify-center text-brand-blue mb-4 shadow-sm">
        <Icon size={30} />
      </div>

      <h4 className="text-lg font-extrabold text-brand-navy tracking-tight mb-1.5 font-sans">
        {title}
      </h4>

      <p className="text-sm text-brand-slate max-w-sm leading-relaxed mb-6">
        {description}
      </p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="btn-primary text-sm py-2.5 px-6 shadow-btn-3d-sm"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
