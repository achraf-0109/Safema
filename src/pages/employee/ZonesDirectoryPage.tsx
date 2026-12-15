import React, { useState } from 'react';
import { AlertTriangle, QrCode, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useSafemaStore } from '../../stores/useSafemaStore';

export const ZonesDirectoryPage: React.FC = () => {
  const zones = useSafemaStore((s) => s.db.zones);
  const departments = useSafemaStore((s) => s.db.departments);
  const currentUser = useSafemaStore((s) => s.getCurrentUser());

  const [deptFilter, setDeptFilter] = useState<string>('all');

  const filtered = zones.filter((z) =>
    deptFilter === 'all' ? true : z.departmentId === deptFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#102B46]">
            Consignes de sécurité par zone
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Consultez les fiches sécurité de chaque espace ou scannez leur QR code d’entrée.
          </p>
        </div>

        <Link to="/app/scan">
          <Button>
            <QrCode className="h-4 w-4" />
            Scanner un QR code
          </Button>
        </Link>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setDeptFilter('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
            deptFilter === 'all'
              ? 'bg-[#087E8B] text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          Toutes les zones
        </button>
        {departments.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setDeptFilter(d.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
              deptFilter === d.id
                ? 'bg-[#087E8B] text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((zone) => {
          const dept = departments.find((d) => d.id === zone.departmentId);
          const isExternal = currentUser && currentUser.departmentId !== zone.departmentId;

          return (
            <Card key={zone.id} padding="none" className="overflow-hidden flex flex-col">
              <div className="relative h-36 bg-slate-100">
                <img
                  src={zone.imageUrl}
                  alt={zone.name}
                  className="w-full h-full object-cover"
                />
                {isExternal && (
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-white text-[11px] font-bold flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    Autre département
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs font-semibold text-[#087E8B]">{dept?.name}</p>
                  <h2 className="font-heading text-base font-bold text-[#102B46] mt-1">
                    {zone.name}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{zone.description}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="text-xs text-slate-500">
                    {zone.mandatoryPpe.length} EPI requis
                  </span>
                  <Link to={`/zones/${zone.id}`}>
                    <Button variant="outline" size="sm">
                      <ShieldCheck className="h-4 w-4 text-[#087E8B]" />
                      Consulter
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
