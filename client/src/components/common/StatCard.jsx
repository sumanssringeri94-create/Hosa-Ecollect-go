import React from 'react';

export default function StatCard({
  icon: Icon,
  label,
  value,
  subtext,
  trend,
  trendPositive = true,
  colorScheme = 'forest', // 'forest', 'terracotta', 'olive', 'sand'
  isSample = true,
  className = '',
}) {
  const colorMap = {
    forest: {
      iconBg: 'bg-pastel-blue text-brand-blue border border-pastel-blueBorder',
      accentBorder: 'hover:border-brand-blue',
    },
    terracotta: {
      iconBg: 'bg-pastel-amber text-amber-800 border border-pastel-amberBorder',
      accentBorder: 'hover:border-amber-400',
    },
    olive: {
      iconBg: 'bg-pastel-sage text-emerald-800 border border-pastel-sageBorder',
      accentBorder: 'hover:border-emerald-400',
    },
    sand: {
      iconBg: 'bg-cream-200 text-brand-darkSlate border border-cream-400',
      accentBorder: 'hover:border-cream-500',
    },
  };

  const scheme = colorMap[colorScheme] || colorMap.forest;

  return (
    <div
      className={`card p-6 relative overflow-hidden transition-all duration-300 rounded-[24px] ${scheme.accentBorder} ${className}`}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-2xs ${scheme.iconBg}`}>
          {Icon && <Icon size={22} />}
        </div>

        <div className="flex flex-col items-end gap-1.5">
          {trend && (
            <span
              className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                trendPositive
                  ? 'bg-pastel-sage text-emerald-900 border border-pastel-sageBorder'
                  : 'bg-pastel-amber text-amber-900 border border-pastel-amberBorder'
              }`}
            >
              {trend}
            </span>
          )}
          {isSample && (
            <span className="text-[10px] tracking-wider uppercase font-bold text-brand-muted bg-cream-100 px-2 py-0.5 rounded-full border border-cream-300">
              Sample Data
            </span>
          )}
        </div>
      </div>

      <div>
        <div className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight font-sans">
          {value}
        </div>
        <div className="text-xs font-bold uppercase tracking-wider text-brand-slate mt-1">{label}</div>
        {subtext && <div className="text-xs text-brand-muted mt-2 font-medium">{subtext}</div>}
      </div>
    </div>
  );
}
