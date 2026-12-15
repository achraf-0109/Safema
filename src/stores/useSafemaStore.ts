import { create } from 'zustand';
import { createSeedDatabase } from '../data/seed';
import { POINTS_CONFIG } from '../lib/labels';
import { safemaRepository } from '../repositories/local/LocalSafemaRepository';
import type {
  CorrectiveAction,
  CorrectiveActionStatus,
  Employee,
  HazardReport,
  IndustrialZone,
  Notification,
  PointTransaction,
  ReportStatus,
  ReportType,
  SafemaDatabase,
  SafetyAcknowledgment,
  SafetyCampaign,
  SeverityLevel,
  UserRole,
} from '../types';

const SESSION_KEY = 'safema_demo_session_v1';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'info' | 'warning' | 'danger';
}

interface DemoSession {
  employeeId: string;
  role: UserRole;
}

function loadSession(): DemoSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as DemoSession) : null;
  } catch {
    return null;
  }
}

function saveSession(session: DemoSession | null): void {
  try {
    if (!session) {
      localStorage.removeItem(SESSION_KEY);
    } else {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage errors for session
  }
}

function applyBadgeMilestones(employee: Employee): Employee {
  const badges = new Set(employee.badgeIds);
  if (employee.points >= 200) badges.add('badge-champion');
  if (employee.points >= 300) badges.add('badge-ambassador');
  if (employee.completedModuleIds.length >= 4) badges.add('badge-expert');
  return { ...employee, badgeIds: Array.from(badges) };
}

interface CreateReportInput {
  type: ReportType;
  title: string;
  description: string;
  departmentId: string;
  zoneId?: string;
  severity: SeverityLevel;
  photoDataUrl?: string;
}

interface AssignActionInput {
  reportId: string;
  title: string;
  description: string;
  assigneeName: string;
  departmentId: string;
  dueDate: string;
}

interface SafemaState {
  db: SafemaDatabase;
  initialized: boolean;
  isLoading: boolean;
  session: DemoSession | null;
  toasts: ToastMessage[];

  initialize: () => Promise<void>;
  loginAsRole: (role: UserRole, employeeId?: string) => void;
  logout: () => void;

  getCurrentUser: () => Employee | null;

  submitReport: (input: CreateReportInput) => Promise<HazardReport>;
  assignCorrectiveAction: (input: AssignActionInput) => Promise<CorrectiveAction>;
  updateReportStatus: (
    reportId: string,
    status: ReportStatus,
    hseFeedback?: string
  ) => Promise<void>;
  validateAndResolveReport: (reportId: string, hseFeedback?: string) => Promise<void>;
  updateCorrectiveActionStatus: (
    actionId: string,
    status: CorrectiveActionStatus
  ) => Promise<void>;

  completeLearningModule: (
    moduleId: string,
    score: number,
    totalQuestions: number
  ) => Promise<{ pointsAwarded: number }>;

  acknowledgeZone: (zoneId: string) => Promise<SafetyAcknowledgment | null>;
  upsertZone: (zone: IndustrialZone) => Promise<void>;
  createCampaign: (campaign: Omit<SafetyCampaign, 'id'>) => Promise<void>;

  markNotificationRead: (notificationId: string) => Promise<void>;
  markAllNotificationsRead: (role: UserRole, employeeId?: string) => Promise<void>;

  resetDemoData: () => Promise<void>;

  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

export const useSafemaStore = create<SafemaState>((set, get) => ({
  db: createSeedDatabase(),
  initialized: false,
  isLoading: false,
  session: loadSession(),
  toasts: [],

  initialize: async () => {
    if (get().initialized) return;
    set({ isLoading: true });
    try {
      const db = await safemaRepository.loadDatabase();
      set({ db, initialized: true, isLoading: false });
    } catch {
      set({ initialized: true, isLoading: false });
    }
  },

  loginAsRole: (role, employeeId) => {
    const { db } = get();
    const targetEmployee =
      (employeeId && db.employees.find((e) => e.id === employeeId)) ||
      db.employees.find((e) => e.role === role) ||
      db.employees[0];

    if (!targetEmployee) return;

    const session: DemoSession = {
      employeeId: targetEmployee.id,
      role: targetEmployee.role,
    };
    saveSession(session);
    set({ session });
  },

  logout: () => {
    saveSession(null);
    set({ session: null });
  },

  getCurrentUser: () => {
    const { db, session } = get();
    if (!session) return null;
    return db.employees.find((e) => e.id === session.employeeId) ?? null;
  },

  submitReport: async (input) => {
    const { db } = get();
    const currentUser = get().getCurrentUser();
    if (!currentUser) {
      throw new Error('Veuillez vous connecter à un compte de démonstration.');
    }

    const nowIso = new Date().toISOString();
    const nextNumber = db.reports.length + 11;
    const report: HazardReport = {
      id: `rep-${Date.now()}`,
      reference: `SIG-2026-${String(nextNumber).padStart(3, '0')}`,
      type: input.type,
      title: input.title.trim(),
      description: input.description.trim(),
      departmentId: input.departmentId,
      zoneId: input.zoneId || undefined,
      severity: input.severity,
      status: 'nouveau',
      photoDataUrl: input.photoDataUrl,
      reporterId: currentUser.id,
      reporterName: currentUser.fullName,
      createdAt: nowIso,
      updatedAt: nowIso,
      pointsAwarded: false,
    };

    const hseNotif: Notification = {
      id: `notif-${Date.now()}`,
      targetRole: 'hse',
      title:
        input.severity === 'critique' || input.type === 'accident'
          ? `Alerte ${report.reference} : ${report.title}`
          : `Nouveau signalement ${report.reference}`,
      message: `${currentUser.fullName} a soumis un signalement (${report.severity}).`,
      type: input.severity === 'critique' || input.type === 'accident' ? 'danger' : 'warning',
      linkTo: `/hse/reports/${report.id}`,
      isRead: false,
      createdAt: nowIso,
    };

    const updatedEmployees = db.employees.map((emp) => {
      if (emp.id !== currentUser.id) return emp;
      const badges = new Set(emp.badgeIds);
      badges.add('badge-first-report');
      return { ...emp, badgeIds: Array.from(badges) };
    });

    const nextDb: SafemaDatabase = {
      ...db,
      reports: [report, ...db.reports],
      notifications: [hseNotif, ...db.notifications],
      employees: updatedEmployees,
    };

    await safemaRepository.saveDatabase(nextDb);
    set({ db: nextDb });
    get().addToast({
      title: `Signalement ${report.reference} enregistré`,
      description: 'Transmis immédiatement au responsable HSE.',
      variant: 'success',
    });
    return report;
  },

  assignCorrectiveAction: async (input) => {
    const { db } = get();
    const nowIso = new Date().toISOString();
    const action: CorrectiveAction = {
      id: `act-${Date.now()}`,
      reportId: input.reportId,
      title: input.title.trim(),
      description: input.description.trim(),
      assigneeName: input.assigneeName.trim(),
      departmentId: input.departmentId,
      dueDate: input.dueDate,
      status: 'a_faire',
      createdAt: nowIso,
    };

    const targetReport = db.reports.find((r) => r.id === input.reportId);
    const updatedReports = db.reports.map((r) =>
      r.id === input.reportId
        ? {
            ...r,
            status: r.status === 'nouveau' ? ('en_cours' as const) : r.status,
            updatedAt: nowIso,
          }
        : r
    );

    const notifications = [...db.notifications];
    if (targetReport) {
      notifications.unshift({
        id: `notif-${Date.now()}-act`,
        targetRole: 'employee',
        targetEmployeeId: targetReport.reporterId,
        title: `Action corrective assignée (${targetReport.reference})`,
        message: `${action.title} — Responsable : ${action.assigneeName}.`,
        type: 'info',
        linkTo: `/app/reports/${targetReport.id}`,
        isRead: false,
        createdAt: nowIso,
      });
    }

    const nextDb: SafemaDatabase = {
      ...db,
      correctiveActions: [action, ...db.correctiveActions],
      reports: updatedReports,
      notifications,
    };

    await safemaRepository.saveDatabase(nextDb);
    set({ db: nextDb });
    get().addToast({
      title: 'Action corrective créée',
      description: `Assignée à ${action.assigneeName}.`,
      variant: 'success',
    });
    return action;
  },

  updateReportStatus: async (reportId, status, hseFeedback) => {
    const { db } = get();
    const nowIso = new Date().toISOString();
    const target = db.reports.find((r) => r.id === reportId);
    if (!target) return;

    const updatedReports = db.reports.map((r) =>
      r.id === reportId
        ? {
            ...r,
            status,
            hseFeedback: hseFeedback !== undefined ? hseFeedback : r.hseFeedback,
            updatedAt: nowIso,
          }
        : r
    );

    const notif: Notification = {
      id: `notif-${Date.now()}-st`,
      targetRole: 'employee',
      targetEmployeeId: target.reporterId,
      title: `Mise à jour ${target.reference}`,
      message: `Votre signalement "${target.title}" est désormais : ${
        status === 'nouveau' ? 'Nouveau' : status === 'en_cours' ? 'En cours' : 'Résolu'
      }.`,
      type: status === 'resolu' ? 'success' : 'info',
      linkTo: `/app/reports/${target.id}`,
      isRead: false,
      createdAt: nowIso,
    };

    const nextDb: SafemaDatabase = {
      ...db,
      reports: updatedReports,
      notifications: [notif, ...db.notifications],
    };

    await safemaRepository.saveDatabase(nextDb);
    set({ db: nextDb });
    get().addToast({
      title: 'Statut mis à jour',
      variant: 'success',
    });
  },

  validateAndResolveReport: async (reportId, hseFeedback) => {
    const { db } = get();
    const hseUser = get().getCurrentUser();
    const target = db.reports.find((r) => r.id === reportId);
    if (!target) return;

    const nowIso = new Date().toISOString();
    const shouldAward = !target.pointsAwarded;
    const pointsToAward =
      target.type === 'amelioration' ? POINTS_CONFIG.improvement : POINTS_CONFIG.report;

    const updatedReports = db.reports.map((r) =>
      r.id === reportId
        ? {
            ...r,
            status: 'resolu' as const,
            hseFeedback: hseFeedback?.trim() ? hseFeedback.trim() : r.hseFeedback,
            pointsAwarded: true,
            validatedBy: hseUser?.fullName ?? 'Responsable HSE',
            validatedAt: r.validatedAt ?? nowIso,
            updatedAt: nowIso,
          }
        : r
    );

    // Also close open corrective actions linked to this report if desired? Keep explicit, or mark if none.
    let updatedEmployees = db.employees;
    let updatedTransactions = db.pointTransactions;

    if (shouldAward) {
      updatedEmployees = db.employees.map((emp) => {
        if (emp.id !== target.reporterId) return emp;
        return applyBadgeMilestones({
          ...emp,
          points: emp.points + pointsToAward,
        });
      });

      const tx: PointTransaction = {
        id: `pt-${Date.now()}`,
        employeeId: target.reporterId,
        amount: pointsToAward,
        reason:
          target.type === 'amelioration'
            ? `Amélioration approuvée : ${target.title}`
            : `Signalement validé : ${target.title}`,
        sourceType: target.type === 'amelioration' ? 'improvement' : 'report',
        sourceId: target.id,
        createdAt: nowIso,
      };
      updatedTransactions = [tx, ...db.pointTransactions];
    }

    const notif: Notification = {
      id: `notif-${Date.now()}-val`,
      targetRole: 'employee',
      targetEmployeeId: target.reporterId,
      title: shouldAward
        ? `Contribution validée (+${pointsToAward} pts)`
        : `Signalement ${target.reference} résolu`,
      message: shouldAward
        ? `Votre signalement "${target.title}" a été résolu et validé par le service HSE.`
        : `Le signalement "${target.title}" est clôturé comme résolu.`,
      type: 'success',
      linkTo: `/app/reports/${target.id}`,
      isRead: false,
      createdAt: nowIso,
    };

    const nextDb: SafemaDatabase = {
      ...db,
      reports: updatedReports,
      employees: updatedEmployees,
      pointTransactions: updatedTransactions,
      notifications: [notif, ...db.notifications],
    };

    await safemaRepository.saveDatabase(nextDb);
    set({ db: nextDb });
    get().addToast({
      title: shouldAward
        ? `Signalement résolu et +${pointsToAward} pts attribués`
        : 'Signalement clôturé comme résolu',
      variant: 'success',
    });
  },

  updateCorrectiveActionStatus: async (actionId, status) => {
    const { db } = get();
    const nowIso = new Date().toISOString();
    const targetAction = db.correctiveActions.find((a) => a.id === actionId);
    if (!targetAction) return;

    const updatedActions = db.correctiveActions.map((a) =>
      a.id === actionId
        ? {
            ...a,
            status,
            completedAt: status === 'terminee' ? nowIso : undefined,
          }
        : a
    );

    const notifications = [...db.notifications];
    if (status === 'terminee') {
      const linkedReport = db.reports.find((r) => r.id === targetAction.reportId);
      if (linkedReport) {
        notifications.unshift({
          id: `notif-${Date.now()}-act-done`,
          targetRole: 'employee',
          targetEmployeeId: linkedReport.reporterId,
          title: `Action corrective terminée (${linkedReport.reference})`,
          message: `L'action "${targetAction.title}" a été marquée comme terminée.`,
          type: 'success',
          linkTo: `/app/reports/${linkedReport.id}`,
          isRead: false,
          createdAt: nowIso,
        });
      }
    }

    const nextDb: SafemaDatabase = {
      ...db,
      correctiveActions: updatedActions,
      notifications,
    };

    await safemaRepository.saveDatabase(nextDb);
    set({ db: nextDb });
    get().addToast({
      title: 'Action corrective mise à jour',
      variant: 'success',
    });
  },

  completeLearningModule: async (moduleId, score, totalQuestions) => {
    const { db } = get();
    const currentUser = get().getCurrentUser();
    const mod = db.learningModules.find((m) => m.id === moduleId);
    if (!currentUser || !mod) return { pointsAwarded: 0 };

    const alreadyCompleted = currentUser.completedModuleIds.includes(moduleId);
    const nowIso = new Date().toISOString();

    const progressIdx = db.learningProgress.findIndex(
      (p) => p.employeeId === currentUser.id && p.moduleId === moduleId
    );
    const newProgress = {
      employeeId: currentUser.id,
      moduleId,
      completed: true,
      score,
      totalQuestions,
      completedAt: nowIso,
    };
    const updatedProgress =
      progressIdx >= 0
        ? db.learningProgress.map((p, idx) => (idx === progressIdx ? newProgress : p))
        : [...db.learningProgress, newProgress];

    let pointsAwarded = 0;
    let updatedEmployees = db.employees;
    let updatedTransactions = db.pointTransactions;
    const notifications = [...db.notifications];

    if (!alreadyCompleted) {
      pointsAwarded =
        mod.kind === 'simulation' ? POINTS_CONFIG.simulation : POINTS_CONFIG.learning;

      updatedEmployees = db.employees.map((emp) => {
        if (emp.id !== currentUser.id) return emp;
        return applyBadgeMilestones({
          ...emp,
          points: emp.points + pointsAwarded,
          completedModuleIds: [...emp.completedModuleIds, moduleId],
        });
      });

      updatedTransactions = [
        {
          id: `pt-${Date.now()}`,
          employeeId: currentUser.id,
          amount: pointsAwarded,
          reason: `${mod.kind === 'simulation' ? 'Simulation' : 'Module'} complété : ${mod.title}`,
          sourceType: mod.kind === 'simulation' ? 'simulation' : 'learning',
          sourceId: moduleId,
          createdAt: nowIso,
        },
        ...db.pointTransactions,
      ];

      notifications.unshift({
        id: `notif-${Date.now()}-learn`,
        targetRole: 'employee',
        targetEmployeeId: currentUser.id,
        title: `+${pointsAwarded} points sécurité gagnés !`,
        message: `Activité validée : ${mod.title}.`,
        type: 'success',
        linkTo: '/app/league',
        isRead: false,
        createdAt: nowIso,
      });
    }

    const nextDb: SafemaDatabase = {
      ...db,
      learningProgress: updatedProgress,
      employees: updatedEmployees,
      pointTransactions: updatedTransactions,
      notifications,
    };

    await safemaRepository.saveDatabase(nextDb);
    set({ db: nextDb });

    get().addToast({
      title:
        pointsAwarded > 0
          ? `Activité validée : +${pointsAwarded} pts !`
          : 'Activité révisée avec succès',
      description:
        pointsAwarded > 0
          ? 'Vos points et votre classement départemental ont été mis à jour.'
          : 'Points déjà attribués pour cette activité.',
      variant: 'success',
    });

    return { pointsAwarded };
  },

  acknowledgeZone: async (zoneId) => {
    const { db } = get();
    const currentUser = get().getCurrentUser();
    const zone = db.zones.find((z) => z.id === zoneId);
    if (!currentUser || !zone) return null;

    const ack: SafetyAcknowledgment = {
      id: `ack-${Date.now()}`,
      employeeId: currentUser.id,
      zoneId: zone.id,
      employeeDepartmentId: currentUser.departmentId,
      zoneDepartmentId: zone.departmentId,
      isCrossDepartment: currentUser.departmentId !== zone.departmentId,
      acknowledgedAt: new Date().toISOString(),
    };

    const nextDb: SafemaDatabase = {
      ...db,
      acknowledgments: [ack, ...db.acknowledgments],
    };

    await safemaRepository.saveDatabase(nextDb);
    set({ db: nextDb });
    get().addToast({
      title: 'Prise de connaissance enregistrée',
      description: `Consignes validées pour : ${zone.name}.`,
      variant: 'success',
    });
    return ack;
  },

  upsertZone: async (zone) => {
    const { db } = get();
    const exists = db.zones.some((z) => z.id === zone.id);
    const updatedZone: IndustrialZone = {
      ...zone,
      qrPath: `/zones/${zone.id}`,
      updatedAt: new Date().toISOString(),
    };
    const zones = exists
      ? db.zones.map((z) => (z.id === zone.id ? updatedZone : z))
      : [...db.zones, updatedZone];

    const nextDb: SafemaDatabase = { ...db, zones };
    await safemaRepository.saveDatabase(nextDb);
    set({ db: nextDb });
    get().addToast({
      title: exists ? 'Zone mise à jour' : 'Nouvelle zone créée',
      description: `Le QR code de "${updatedZone.name}" pointe vers les consignes à jour.`,
      variant: 'success',
    });
  },

  createCampaign: async (campaignInput) => {
    const { db } = get();
    const nowIso = new Date().toISOString();
    const campaign: SafetyCampaign = {
      ...campaignInput,
      id: `camp-${Date.now()}`,
    };

    const notif: Notification = {
      id: `notif-${Date.now()}-camp`,
      targetRole: 'employee',
      title: `Nouvelle campagne : ${campaign.title}`,
      message: campaign.description,
      type: 'info',
      linkTo: '/app',
      isRead: false,
      createdAt: nowIso,
    };

    const nextDb: SafemaDatabase = {
      ...db,
      campaigns: [campaign, ...db.campaigns],
      notifications: [notif, ...db.notifications],
    };

    await safemaRepository.saveDatabase(nextDb);
    set({ db: nextDb });
    get().addToast({
      title: 'Campagne publiée',
      description: 'Visible immédiatement sur les tableaux de bord collaborateurs.',
      variant: 'success',
    });
  },

  markNotificationRead: async (notificationId) => {
    const { db } = get();
    const nextDb: SafemaDatabase = {
      ...db,
      notifications: db.notifications.map((n) =>
        n.id === notificationId ? { ...n, isRead: true } : n
      ),
    };
    await safemaRepository.saveDatabase(nextDb);
    set({ db: nextDb });
  },

  markAllNotificationsRead: async (role, employeeId) => {
    const { db } = get();
    const nextDb: SafemaDatabase = {
      ...db,
      notifications: db.notifications.map((n) => {
        if (role === 'hse' && n.targetRole === 'hse') {
          return { ...n, isRead: true };
        }
        if (
          role === 'employee' &&
          n.targetRole === 'employee' &&
          (!n.targetEmployeeId || n.targetEmployeeId === employeeId)
        ) {
          return { ...n, isRead: true };
        }
        return n;
      }),
    };
    await safemaRepository.saveDatabase(nextDb);
    set({ db: nextDb });
  },

  resetDemoData: async () => {
    const freshSeed = createSeedDatabase();
    await safemaRepository.resetDatabase(freshSeed);
    const session: DemoSession = {
      employeeId: 'emp-karim',
      role: 'employee',
    };
    saveSession(session);
    set({ db: freshSeed, session });
    get().addToast({
      title: 'Données de démonstration réinitialisées',
      description: 'Le jeu de données initial a été restauré.',
      variant: 'info',
    });
  },

  addToast: (toast) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
    setTimeout(() => {
      get().dismissToast(id);
    }, 4500);
  },

  dismissToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }));
  },
}));
