import React from 'react';
import { Info } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '../../components/ui/Card';
import { ACTION_STATUS_LABELS, SEVERITY_LABELS } from '../../lib/labels';
import { useSafemaStore } from '../../stores/useSafemaStore';

const COLORS = ['#087E8B', '#102B46', '#21C4C3', '#F59E0B', '#DC2626'];

export const HseAnalyticsPage: React.FC = () => {
  const db = useSafemaStore((s) => s.db);

  // 1. Reports over time (grouped by day label)
  const reportsByDateMap = new Map<string, number>();
  db.reports.forEach((r) => {
    const label = new Date(r.createdAt).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
    });
    reportsByDateMap.set(label, (reportsByDateMap.get(label) ?? 0) + 1);
  });
  const reportsTimeline = Array.from(reportsByDateMap.entries())
    .map(([date, count]) => ({ date, count }))
    .reverse();

  // 2. Reports by severity
  const severityData = (['faible', 'moyenne', 'elevee', 'critique'] as const).map((sev) => ({
    name: SEVERITY_LABELS[sev],
    count: db.reports.filter((r) => r.severity === sev).length,
  }));

  // 3. Distribution by industrial zone
  const zoneData = db.zones.map((z) => ({
    name: z.name.length > 18 ? `${z.name.slice(0, 16)}…` : z.name,
    count: db.reports.filter((r) => r.zoneId === z.id).length,
  }));

  // 4. Department engagement comparison
  const deptEngagement = db.departments.map((d) => {
    const members = db.employees.filter((e) => e.departmentId === d.id);
    const totalPts = members.reduce((sum, e) => sum + e.points, 0);
    return {
      name: d.name,
      score: Math.round((totalPts / Math.max(d.memberCount, 1)) * 10),
    };
  });

  // 5. Corrective action status distribution
  const actionStatusData = (['a_faire', 'en_cours', 'terminee'] as const).map((st) => ({
    name: ACTION_STATUS_LABELS[st],
    value: db.correctiveActions.filter((a) => a.status === st).length,
  }));

  // 6. Learning completion by department
  const learningByDept = db.departments.map((d) => {
    const members = db.employees.filter((e) => e.departmentId === d.id);
    const completed = members.reduce((sum, e) => sum + e.completedModuleIds.length, 0);
    const possible = Math.max(members.length * db.learningModules.length, 1);
    return {
      name: d.name,
      taux: Math.round((completed / possible) * 100),
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#102B46]">
          Statistiques & analyses HSE
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Visualisation complète des indicateurs de prévention et de la culture sécurité.
        </p>
      </div>

      <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-600">
        <Info className="h-4 w-4 text-[#087E8B] shrink-0" />
        <span>
          Données calculées dynamiquement à partir du référentiel local de démonstration.
        </span>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="font-heading text-base font-bold text-[#102B46] mb-4">
            Évolution des signalements
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={reportsTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="count"
                  name="Signalements"
                  stroke="#087E8B"
                  fill="#21C4C3"
                  fillOpacity={0.25}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="font-heading text-base font-bold text-[#102B46] mb-4">
            Signalements par niveau de gravité
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={severityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" name="Nombre" fill="#102B46" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="font-heading text-base font-bold text-[#102B46] mb-4">
            Répartition par zone industrielle
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={zoneData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" name="Signalements" fill="#087E8B" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="font-heading text-base font-bold text-[#102B46] mb-4">
            Engagement comparé par département
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptEngagement}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="score" name="Indice normalisé" fill="#21C4C3" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="font-heading text-base font-bold text-[#102B46] mb-4">
            Statut des actions correctives
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={actionStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  label
                >
                  {actionStatusData.map((entry, idx) => (
                    <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="font-heading text-base font-bold text-[#102B46] mb-4">
            Complétion formation par département (%)
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={learningByDept}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="taux" name="Complétion (%)" fill="#16A34A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};
