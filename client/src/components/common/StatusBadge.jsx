import React from 'react';
import {
  Clock,
  CheckCircle2,
  Truck,
  RotateCw,
  Award,
  XCircle,
  ShieldCheck,
  Calendar,
} from 'lucide-react';

export const STATUS_CONFIG = {
  submitted: {
    label: 'Submitted',
    bg: 'bg-pastel-amber',
    text: 'text-amber-900',
    border: 'border-pastel-amberBorder',
    icon: Clock,
  },
  pending: {
    label: 'Submitted',
    bg: 'bg-pastel-amber',
    text: 'text-amber-900',
    border: 'border-pastel-amberBorder',
    icon: Clock,
  },
  verified: {
    label: 'Verified',
    bg: 'bg-pastel-blue',
    text: 'text-brand-blue',
    border: 'border-pastel-blueBorder',
    icon: ShieldCheck,
  },
  assigned: {
    label: 'Partners Assigned',
    bg: 'bg-pastel-sage',
    text: 'text-emerald-900',
    border: 'border-pastel-sageBorder',
    icon: CheckCircle2,
  },
  scheduled: {
    label: 'Pickup Scheduled',
    bg: 'bg-cream-200',
    text: 'text-brand-darkSlate',
    border: 'border-cream-400',
    icon: Calendar,
  },
  pickup_scheduled: {
    label: 'Pickup Scheduled',
    bg: 'bg-cream-200',
    text: 'text-brand-darkSlate',
    border: 'border-cream-400',
    icon: Calendar,
  },
  collected: {
    label: 'Collected',
    bg: 'bg-pastel-blue',
    text: 'text-brand-blue',
    border: 'border-pastel-blueBorder',
    icon: Truck,
  },
  in_recycling: {
    label: 'Recycling in Progress',
    bg: 'bg-pastel-amber',
    text: 'text-amber-900',
    border: 'border-pastel-amberBorder',
    icon: RotateCw,
  },
  recycling_in_progress: {
    label: 'Recycling in Progress',
    bg: 'bg-pastel-amber',
    text: 'text-amber-900',
    border: 'border-pastel-amberBorder',
    icon: RotateCw,
  },
  completed: {
    label: 'Recycled & Certified',
    bg: 'bg-pastel-sage',
    text: 'text-emerald-900',
    border: 'border-pastel-sageBorder',
    icon: Award,
  },
  rejected: {
    label: 'Rejected',
    bg: 'bg-red-50',
    text: 'text-red-800',
    border: 'border-red-200',
    icon: XCircle,
  },
  cancelled: {
    label: 'Cancelled',
    bg: 'bg-cream-100',
    text: 'text-brand-muted',
    border: 'border-cream-300',
    icon: XCircle,
  },
};

export default function StatusBadge({ status, className = '' }) {
  const normStatus = (status || '').toLowerCase().replace(/-/g, '_');
  const config = STATUS_CONFIG[normStatus] || {
    label: status || 'Unknown',
    bg: 'bg-cream-100',
    text: 'text-brand-darkSlate',
    border: 'border-cream-300',
    icon: Clock,
  };

  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide border shadow-2xs ${config.bg} ${config.text} ${config.border} ${className}`}
    >
      <Icon size={13} className="shrink-0" />
      <span>{config.label}</span>
    </span>
  );
}
