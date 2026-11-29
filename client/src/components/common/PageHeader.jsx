import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PageHeader({
  title,
  subtitle,
  badge,
  backUrl,
  actions,
  className = '',
}) {
  const navigate = useNavigate();

  return (
    <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-6 border-b border-cream-400 ${className}`}>
      <div className="flex items-start gap-3">
        {backUrl && (
          <button
            onClick={() => navigate(backUrl)}
            className="p-2 -ml-1 text-brand-slate hover:text-brand-blue hover:bg-cream-200 rounded-full transition-colors shrink-0 mt-0.5"
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
          </button>
        )}
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-blue tracking-tight font-sans">
              {title}
            </h1>
            {badge && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pastel-blue text-brand-blue border border-pastel-blueBorder text-xs font-extrabold">
                {badge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-sm text-brand-slate mt-1 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {actions && (
        <div className="flex items-center gap-2.5 flex-wrap shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}
