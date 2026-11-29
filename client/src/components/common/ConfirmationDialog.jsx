import React from 'react';
import Modal from './Modal';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';

export default function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message = 'This action will proceed with the update.',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'warning', // 'warning', 'danger', 'success', 'info'
  loading = false,
}) {
  const iconConfig = {
    warning: { icon: AlertTriangle, color: 'text-amber-800 bg-pastel-amber border-pastel-amberBorder' },
    danger: { icon: AlertTriangle, color: 'text-red-700 bg-red-50 border-red-200' },
    success: { icon: CheckCircle, color: 'text-emerald-800 bg-pastel-sage border-pastel-sageBorder' },
    info: { icon: Info, color: 'text-brand-blue bg-pastel-blue border-pastel-blueBorder' },
  };

  const { icon: Icon, color } = iconConfig[type] || iconConfig.warning;

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <div className="flex flex-col items-center text-center p-2">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border mb-4 shadow-sm ${color}`}>
          <Icon size={28} />
        </div>

        <h3 className="text-xl font-extrabold text-brand-navy mb-2 font-sans">{title}</h3>
        <p className="text-sm text-brand-slate leading-relaxed mb-6 max-w-sm">{message}</p>

        <div className="flex items-center justify-center gap-3 w-full">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="btn-secondary flex-1 py-2.5 text-sm"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`flex-1 py-2.5 text-sm ${
              type === 'danger'
                ? 'rounded-full bg-red-600 hover:bg-red-700 text-white font-bold transition-all shadow-sm'
                : 'btn-primary shadow-btn-3d-sm'
            }`}
          >
            {loading ? 'Processing...' : confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
}
