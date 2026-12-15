import type {
  CorrectiveActionStatus,
  ReportStatus,
  ReportType,
  SeverityLevel,
} from '../types';

export const POINTS_CONFIG = {
  learning: 20,
  simulation: 15,
  report: 30,
  improvement: 50,
} as const;

export const REPORT_TYPE_LABELS: Record<ReportType, string> = {
  danger: 'Danger',
  anomalie: 'Anomalie',
  presque_accident: 'Presque-accident',
  accident: 'Accident',
  amelioration: "Proposition d'amélioration",
};

export const SEVERITY_LABELS: Record<SeverityLevel, string> = {
  faible: 'Faible',
  moyenne: 'Moyenne',
  elevee: 'Élevée',
  critique: 'Critique',
};

export const SEVERITY_STYLES: Record<SeverityLevel, string> = {
  faible: 'bg-slate-100 text-slate-700 border-slate-200',
  moyenne: 'bg-amber-50 text-amber-800 border-amber-200',
  elevee: 'bg-orange-50 text-orange-800 border-orange-200',
  critique: 'bg-red-50 text-red-700 border-red-200',
};

export const REPORT_STATUS_LABELS: Record<ReportStatus, string> = {
  nouveau: 'Nouveau',
  en_cours: 'En cours',
  resolu: 'Résolu',
};

export const REPORT_STATUS_STYLES: Record<ReportStatus, string> = {
  nouveau: 'bg-sky-50 text-sky-800 border-sky-200',
  en_cours: 'bg-amber-50 text-amber-800 border-amber-200',
  resolu: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

export const ACTION_STATUS_LABELS: Record<CorrectiveActionStatus, string> = {
  a_faire: 'À faire',
  en_cours: 'En cours',
  terminee: 'Terminée',
};

export const ACTION_STATUS_STYLES: Record<CorrectiveActionStatus, string> = {
  a_faire: 'bg-slate-100 text-slate-700 border-slate-200',
  en_cours: 'bg-amber-50 text-amber-800 border-amber-200',
  terminee: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

export function formatDateFr(iso: string): string {
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function formatDateTimeFr(iso: string): string {
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function formatRelativeTimeFr(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "À l'instant";
  if (minutes < 60) return `Il y a ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `Il y a ${hours} h`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Hier';
  return `Il y a ${days} j`;
}

/**
 * Extracts a Safema zone ID from a scanned QR string.
 * Accepts:
 *  - Full URLs matching .../zones/<zoneId> (same origin or Safema path)
 *  - Relative paths like /zones/<zoneId>
 *  - Direct zone IDs like zone-embouteillage
 * Rejects arbitrary external URLs that do not contain a /zones/:id path.
 */
export function extractZoneIdFromQrText(rawText: string, validZoneIds: string[]): string | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;

  if (validZoneIds.includes(trimmed)) {
    return trimmed;
  }

  try {
    const asUrl = trimmed.startsWith('http://') || trimmed.startsWith('https://')
      ? new URL(trimmed)
      : new URL(trimmed, 'https://safema.local');

    const match = asUrl.pathname.match(/\/zones\/([a-zA-Z0-9_-]+)\/?$/);
    if (match && match[1] && validZoneIds.includes(match[1])) {
      return match[1];
    }
  } catch {
    const match = trimmed.match(/\/zones\/([a-zA-Z0-9_-]+)\/?$/);
    if (match && match[1] && validZoneIds.includes(match[1])) {
      return match[1];
    }
  }

  return null;
}

/**
 * Compresses an uploaded image file to a lightweight JPEG data URL
 * so LocalStorage quota is respected during demo sessions.
 */
export function compressImageToDataUrl(file: File, maxDimension = 960, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Impossible de lire le fichier image."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Le fichier sélectionné n'est pas une image valide."));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error("Impossible d'initialiser le traitement d'image."));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
