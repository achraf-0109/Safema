import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6 bg-white rounded-xl border border-dashed border-slate-200">
      <div className="h-12 w-12 rounded-full bg-[#F1F7FA] text-[#087E8B] flex items-center justify-center mb-3">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="font-heading text-base font-bold text-[#102B46]">{title}</h3>
      <p className="text-sm text-slate-500 max-w-md mt-1 mb-4">{description}</p>
      {action}
    </div>
  );
};
