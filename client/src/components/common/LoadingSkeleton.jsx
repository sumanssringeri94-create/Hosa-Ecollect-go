import React from 'react';

export default function LoadingSkeleton({ type = 'card', count = 3, className = '' }) {
  if (type === 'table') {
    return (
      <div className={`space-y-3 animate-pulse ${className}`}>
        <div className="h-10 bg-cream-200 rounded-xl w-full" />
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="h-14 bg-cream-100 rounded-xl w-full border border-cream-300" />
        ))}
      </div>
    );
  }

  if (type === 'stat' || type === 'stats') {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse ${className}`}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="card p-6 h-36 bg-white border border-cream-300 flex flex-col justify-between rounded-[24px]">
            <div className="w-12 h-12 rounded-2xl bg-cream-200" />
            <div className="space-y-2">
              <div className="h-6 bg-cream-200 rounded w-1/2" />
              <div className="h-3 bg-cream-200 rounded w-3/4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'grid') {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse ${className}`}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="card p-6 bg-white border border-cream-300 h-64 rounded-[28px] flex flex-col justify-between">
            <div className="h-5 bg-cream-200 rounded w-1/3 mb-3" />
            <div className="h-8 bg-cream-200 rounded w-3/4 mb-2" />
            <div className="h-16 bg-cream-100 rounded w-full mb-4" />
            <div className="h-4 bg-cream-200 rounded w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`space-y-4 animate-pulse ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card p-6 bg-white border border-cream-300 h-28 rounded-[24px]" />
      ))}
    </div>
  );
}
