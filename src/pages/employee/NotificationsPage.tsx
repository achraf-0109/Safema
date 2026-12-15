import React from 'react';
import { Bell, CheckCheck, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatRelativeTimeFr } from '../../lib/labels';
import { useSafemaStore } from '../../stores/useSafemaStore';

export const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const currentUser = useSafemaStore((s) => s.getCurrentUser());
  const notifications = useSafemaStore((s) => s.db.notifications);
  const markNotificationRead = useSafemaStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = useSafemaStore((s) => s.markAllNotificationsRead);

  const myNotifications = notifications.filter(
    (n) =>
      n.targetRole === 'employee' &&
      (!n.targetEmployeeId || n.targetEmployeeId === currentUser?.id)
  );
  const unreadCount = myNotifications.filter((n) => !n.isRead).length;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#102B46]">
            Notifications ({unreadCount} non lue{unreadCount > 1 ? 's' : ''})
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Notifications applicatives de démonstration liées à vos signalements et défis.
          </p>
        </div>

        {unreadCount > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => void markAllNotificationsRead('employee', currentUser?.id)}
          >
            <CheckCheck className="h-4 w-4" />
            Tout marquer comme lu
          </Button>
        )}
      </div>

      <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-500">
        <Info className="h-4 w-4 text-[#087E8B] shrink-0" />
        <span>
          Ces alertes sont des notifications internes de démonstration (sans envoi réel de SMS ou
          d’e-mail).
        </span>
      </div>

      {myNotifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="Aucune notification"
          description="Vous êtes à jour ! Les mises à jour de vos signalements et campagnes apparaîtront ici."
        />
      ) : (
        <div className="space-y-3">
          {myNotifications.map((notif) => (
            <Card
              key={notif.id}
              onClick={() => {
                void markNotificationRead(notif.id);
                if (notif.linkTo) navigate(notif.linkTo);
              }}
              className={`cursor-pointer transition-colors ${
                notif.isRead
                  ? 'bg-white border-slate-200/70'
                  : 'bg-[#F1F7FA] border-[#087E8B]/40'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {!notif.isRead && (
                      <span className="h-2 w-2 rounded-full bg-[#087E8B] shrink-0" />
                    )}
                    <h2 className="font-heading text-sm font-bold text-[#102B46]">
                      {notif.title}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-600">{notif.message}</p>
                </div>
                <span className="text-[11px] text-slate-400 shrink-0">
                  {formatRelativeTimeFr(notif.createdAt)}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
