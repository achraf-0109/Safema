import type {
  CorrectiveAction,
  HazardReport,
  IndustrialZone,
  LearningProgress,
  Notification,
  SafemaDatabase,
  SafetyAcknowledgment,
  SafetyCampaign,
} from '../../types';

/**
 * Asynchronous repository interface for Safema data persistence.
 * LocalSafemaRepository implements this using LocalStorage for the demo.
 * A future SupabaseSafemaRepository can implement the exact same contract
 * without modifying any UI components or store logic.
 */
export interface ISafemaRepository {
  loadDatabase(): Promise<SafemaDatabase>;
  saveDatabase(db: SafemaDatabase): Promise<void>;
  resetDatabase(seed: SafemaDatabase): Promise<SafemaDatabase>;

  createReport(report: HazardReport): Promise<HazardReport>;
  updateReport(report: HazardReport): Promise<HazardReport>;

  createCorrectiveAction(action: CorrectiveAction): Promise<CorrectiveAction>;
  updateCorrectiveAction(action: CorrectiveAction): Promise<CorrectiveAction>;

  upsertZone(zone: IndustrialZone): Promise<IndustrialZone>;
  createCampaign(campaign: SafetyCampaign): Promise<SafetyCampaign>;
  recordAcknowledgment(ack: SafetyAcknowledgment): Promise<SafetyAcknowledgment>;
  saveLearningProgress(progress: LearningProgress): Promise<LearningProgress>;
  addNotification(notification: Notification): Promise<Notification>;
  markNotificationRead(notificationId: string): Promise<void>;
}
