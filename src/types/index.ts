export type UserRole = 'employee' | 'hse';

export type ReportType =
  | 'danger'
  | 'anomalie'
  | 'presque_accident'
  | 'accident'
  | 'amelioration';

export type SeverityLevel = 'faible' | 'moyenne' | 'elevee' | 'critique';

export type ReportStatus = 'nouveau' | 'en_cours' | 'resolu';

export type CorrectiveActionStatus = 'a_faire' | 'en_cours' | 'terminee';

export type NotificationTargetRole = 'employee' | 'hse' | 'all';

export interface Department {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  managerName: string;
  color: string;
}

export interface Employee {
  id: string;
  employeeCode: string;
  fullName: string;
  role: UserRole;
  jobTitle: string;
  departmentId: string;
  avatarUrl: string;
  points: number;
  completedModuleIds: string[];
  badgeIds: string[];
  joinedAt: string;
}

export interface SafetyInstruction {
  id: string;
  title: string;
  description: string;
  category: 'epi' | 'interdiction' | 'procedure' | 'urgence';
}

export interface IndustrialZone {
  id: string;
  name: string;
  departmentId: string;
  imageUrl: string;
  description: string;
  hazards: string[];
  mandatoryPpe: string[];
  instructions: SafetyInstruction[];
  prohibitedActions: string[];
  emergencyProcedure: string;
  qrPath: string;
  updatedAt: string;
}

export interface SafetyAcknowledgment {
  id: string;
  employeeId: string;
  zoneId: string;
  employeeDepartmentId: string;
  zoneDepartmentId: string;
  isCrossDepartment: boolean;
  acknowledgedAt: string;
}

export interface HazardReport {
  id: string;
  reference: string;
  type: ReportType;
  title: string;
  description: string;
  departmentId: string;
  zoneId?: string;
  severity: SeverityLevel;
  status: ReportStatus;
  photoDataUrl?: string;
  reporterId: string;
  reporterName: string;
  createdAt: string;
  updatedAt: string;
  hseFeedback?: string;
  pointsAwarded: boolean;
  validatedBy?: string;
  validatedAt?: string;
}

export interface CorrectiveAction {
  id: string;
  reportId: string;
  title: string;
  description: string;
  assigneeName: string;
  departmentId: string;
  dueDate: string;
  status: CorrectiveActionStatus;
  createdAt: string;
  completedAt?: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  questions: QuizQuestion[];
}

export interface LearningModule {
  id: string;
  title: string;
  topic: string;
  category:
    | 'sols_glissants'
    | 'epi'
    | 'electrique'
    | 'chimique'
    | 'machines'
    | 'incendie'
    | 'manutention'
    | 'organisation';
  kind: 'module' | 'simulation';
  durationMinutes: number;
  pointsReward: number;
  summary: string;
  keyTakeaways: string[];
  imageUrl: string;
  quiz: Quiz;
}

export interface LearningProgress {
  employeeId: string;
  moduleId: string;
  completed: boolean;
  score: number;
  totalQuestions: number;
  completedAt?: string;
}

export interface SafetyChallenge {
  id: string;
  title: string;
  description: string;
  pointsReward: number;
  targetCount: number;
  currentCount: number;
  endDate: string;
  badgeId?: string;
}

export interface PointTransaction {
  id: string;
  employeeId: string;
  amount: number;
  reason: string;
  sourceType: 'learning' | 'simulation' | 'report' | 'improvement' | 'challenge';
  sourceId: string;
  createdAt: string;
}

export interface AchievementBadge {
  id: string;
  name: string;
  description: string;
  iconName: string;
  color: string;
  criteria: string;
}

export interface SafetyCampaign {
  id: string;
  title: string;
  description: string;
  topic: string;
  targetDepartmentId: string | 'all';
  startDate: string;
  endDate: string;
  imageUrl: string;
  linkedModuleId?: string;
  isActive: boolean;
}

export interface Notification {
  id: string;
  targetRole: NotificationTargetRole;
  targetEmployeeId?: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'danger';
  linkTo?: string;
  isRead: boolean;
  createdAt: string;
}

export interface DailySafetyTip {
  id: string;
  title: string;
  content: string;
  category: string;
}

export interface SafemaDatabase {
  departments: Department[];
  employees: Employee[];
  zones: IndustrialZone[];
  acknowledgments: SafetyAcknowledgment[];
  reports: HazardReport[];
  correctiveActions: CorrectiveAction[];
  learningModules: LearningModule[];
  learningProgress: LearningProgress[];
  challenges: SafetyChallenge[];
  pointTransactions: PointTransaction[];
  badges: AchievementBadge[];
  campaigns: SafetyCampaign[];
  notifications: Notification[];
  dailyTips: DailySafetyTip[];
}
