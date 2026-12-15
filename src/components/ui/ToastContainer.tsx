import React from 'react';
import { AlertTriangle, CheckCircle2, Info, ShieldAlert, X } from 'lucide-react';
import { useSafemaStore } from '../../stores/useSafemaStore';

const ICON_MAP = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  danger: ShieldAlert,
};

const STYLE_MAP = {
  success: 'border-emerald-200 bg-white text-emerald-900',
  info: 'border-sky-200 bg-white text-[#102B46]',
  warning: 'border-amber-200 bg-white text-amber-900',
  danger: 'border-red-200 bg-white text-red-900',
};

const ICON_COLOR_MAP = {
  success: 'text-[#16A34A]',
  info: 'text-[#087E8B]',
  warning: 'text-[#F59E0B]',
  danger: 'text-[#DC2626]',
};

export const ToastContainer: React.FC = () => {
  const toasts = useSafemaStore((s) => s.toasts);
  const dismissToast = useSafemaStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-20 md:bottom-6 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none no-print"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon = ICON_MAP[toast.variant];
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-lg ${STYLE_MAP[toast.variant]}`}
          >
            <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${ICON_COLOR_MAP[toast.variant]}`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold">{toast.title}</p>
              {toast.description && (
                <p className="text-xs text-slate-600 mt-0.5">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Fermer la notification"
              className="text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
