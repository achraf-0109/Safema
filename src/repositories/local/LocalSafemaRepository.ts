import { createSeedDatabase } from '../../data/seed';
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
import type { ISafemaRepository } from '../interfaces/ISafemaRepository';

const STORAGE_KEY = 'safema_demo_db_v1';

export class LocalSafemaRepository implements ISafemaRepository {
  private readRaw(): SafemaDatabase {
    try {
      const serialized = localStorage.getItem(STORAGE_KEY);
      if (!serialized) {
        const seed = createSeedDatabase();
        this.writeRaw(seed);
        return seed;
      }
      return JSON.parse(serialized) as SafemaDatabase;
    } catch {
      const seed = createSeedDatabase();
      this.writeRaw(seed);
      return seed;
    }
  }

  private writeRaw(db: SafemaDatabase): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (error) {
      if (
        error instanceof DOMException &&
        (error.name === 'QuotaExceededError' || error.code === 22)
      ) {
        throw new Error(
          "L'espace de stockage local du navigateur est saturé. Veuillez utiliser une image plus légère ou réinitialiser la démonstration."
        );
      }
      throw error;
    }
  }

  async loadDatabase(): Promise<SafemaDatabase> {
    return this.readRaw();
  }

  async saveDatabase(db: SafemaDatabase): Promise<void> {
    this.writeRaw(db);
  }

  async resetDatabase(seed: SafemaDatabase): Promise<SafemaDatabase> {
    this.writeRaw(seed);
    return seed;
  }

  async createReport(report: HazardReport): Promise<HazardReport> {
    const db = this.readRaw();
    db.reports = [report, ...db.reports];
    this.writeRaw(db);
    return report;
  }

  async updateReport(report: HazardReport): Promise<HazardReport> {
    const db = this.readRaw();
    db.reports = db.reports.map((item) => (item.id === report.id ? report : item));
    this.writeRaw(db);
    return report;
  }

  async createCorrectiveAction(action: CorrectiveAction): Promise<CorrectiveAction> {
    const db = this.readRaw();
    db.correctiveActions = [action, ...db.correctiveActions];
    this.writeRaw(db);
    return action;
  }

  async updateCorrectiveAction(action: CorrectiveAction): Promise<CorrectiveAction> {
    const db = this.readRaw();
    db.correctiveActions = db.correctiveActions.map((item) =>
      item.id === action.id ? action : item
    );
    this.writeRaw(db);
    return action;
  }

  async upsertZone(zone: IndustrialZone): Promise<IndustrialZone> {
    const db = this.readRaw();
    const exists = db.zones.some((item) => item.id === zone.id);
    db.zones = exists
      ? db.zones.map((item) => (item.id === zone.id ? zone : item))
      : [...db.zones, zone];
    this.writeRaw(db);
    return zone;
  }

  async createCampaign(campaign: SafetyCampaign): Promise<SafetyCampaign> {
    const db = this.readRaw();
    db.campaigns = [campaign, ...db.campaigns];
    this.writeRaw(db);
    return campaign;
  }

  async recordAcknowledgment(ack: SafetyAcknowledgment): Promise<SafetyAcknowledgment> {
    const db = this.readRaw();
    db.acknowledgments = [ack, ...db.acknowledgments];
    this.writeRaw(db);
    return ack;
  }

  async saveLearningProgress(progress: LearningProgress): Promise<LearningProgress> {
    const db = this.readRaw();
    const idx = db.learningProgress.findIndex(
      (item) =>
        item.employeeId === progress.employeeId && item.moduleId === progress.moduleId
    );
    if (idx >= 0) {
      db.learningProgress[idx] = progress;
    } else {
      db.learningProgress.push(progress);
    }
    this.writeRaw(db);
    return progress;
  }

  async addNotification(notification: Notification): Promise<Notification> {
    const db = this.readRaw();
    db.notifications = [notification, ...db.notifications];
    this.writeRaw(db);
    return notification;
  }

  async markNotificationRead(notificationId: string): Promise<void> {
    const db = this.readRaw();
    db.notifications = db.notifications.map((item) =>
      item.id === notificationId ? { ...item, isRead: true } : item
    );
    this.writeRaw(db);
  }
}

export const safemaRepository: ISafemaRepository = new LocalSafemaRepository();
