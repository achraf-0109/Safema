import React from 'react';
import { Building2, Trophy, Users } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { useSafemaStore } from '../../stores/useSafemaStore';

export const HseDepartmentsPage: React.FC = () => {
  const db = useSafemaStore((s) => s.db);

  const stats = db.departments
    .map((dept) => {
      const members = db.employees.filter((e) => e.departmentId === dept.id);
      const totalPoints = members.reduce((sum, e) => sum + e.points, 0);
      const normalizedScore = Math.round((totalPoints / Math.max(dept.memberCount, 1)) * 10);
      const deptReports = db.reports.filter((r) => r.departmentId === dept.id);
      const deptZones = db.zones.filter((z) => z.departmentId === dept.id);
      return { dept, members, totalPoints, normalizedScore, deptReports, deptZones };
    })
    .sort((a, b) => b.normalizedScore - a.normalizedScore);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#102B46]">
          Départements & engagement collectif
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Vue comparative normalisée selon la taille des équipes.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {stats.map((item, idx) => (
          <Card key={item.dept.id} className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="h-10 w-10 rounded-xl flex items-center justify-center text-white"
                  style={{ backgroundColor: item.dept.color }}
                >
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#102B46]">
                    #{idx + 1} {item.dept.name}
                  </h2>
                  <p className="text-xs text-slate-500">Responsable : {item.dept.managerName}</p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#087E8B]/10 text-[#087E8B] text-xs font-bold">
                <Trophy className="h-3.5 w-3.5" />
                Indice {item.normalizedScore}
              </span>
            </div>

            <p className="text-xs text-slate-600">{item.dept.description}</p>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center">
              <div className="p-2 rounded-lg bg-[#F1F7FA]">
                <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
                  <Users className="h-3 w-3" />
                  Effectif
                </p>
                <p className="font-heading text-sm font-bold text-[#102B46]">
                  {item.dept.memberCount}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-[#F1F7FA]">
                <p className="text-[11px] text-slate-500">Signalements</p>
                <p className="font-heading text-sm font-bold text-[#102B46]">
                  {item.deptReports.length}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-[#F1F7FA]">
                <p className="text-[11px] text-slate-500">Zones QR</p>
                <p className="font-heading text-sm font-bold text-[#102B46]">
                  {item.deptZones.length}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
