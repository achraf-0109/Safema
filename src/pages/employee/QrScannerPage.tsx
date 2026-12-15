import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import {
  AlertTriangle,
  Camera,
  CameraOff,
  ImageUp,
  Info,
  QrCode,
  ShieldAlert,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { extractZoneIdFromQrText } from '../../lib/labels';
import { useSafemaStore } from '../../stores/useSafemaStore';

const QR_READER_ELEMENT_ID = 'safema-qr-reader';

export const QrScannerPage: React.FC = () => {
  const navigate = useNavigate();
  const zones = useSafemaStore((s) => s.db.zones);
  const departments = useSafemaStore((s) => s.db.departments);
  const addToast = useSafemaStore((s) => s.addToast);

  const scannerRef = useRef<Html5Qrcode | null>(null);
  const isMountedRef = useRef(true);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);
  const [isDecodingFile, setIsDecodingFile] = useState(false);

  const validZoneIds = zones.map((z) => z.id);

  const stopCameraSafely = async () => {
    const instance = scannerRef.current;
    if (!instance) return;
    try {
      if (instance.isScanning) {
        await instance.stop();
      }
      instance.clear();
    } catch {
      // Ignore cleanup errors when camera was already stopped
    } finally {
      if (isMountedRef.current) {
        setCameraActive(false);
      }
    }
  };

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      void stopCameraSafely();
    };
  }, []);

  const handleDecodedPayload = async (decodedText: string) => {
    const zoneId = extractZoneIdFromQrText(decodedText, validZoneIds);
    if (!zoneId) {
      setScanError(
        "QR code non reconnu : ce code ne correspond à aucune zone Safema enregistrée. Les liens externes ne sont pas ouverts automatiquement."
      );
      return;
    }

    await stopCameraSafely();
    addToast({
      title: 'Zone identifiée',
      description: 'Chargement des consignes de sécurité de la zone...',
      variant: 'success',
    });
    navigate(`/zones/${zoneId}`);
  };

  const startCamera = async () => {
    setCameraError(null);
    setScanError(null);

    try {
      await stopCameraSafely();
      const html5QrCode = new Html5Qrcode(QR_READER_ELEMENT_ID);
      scannerRef.current = html5QrCode;

      await html5QrCode.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 240, height: 240 } },
        (decodedText) => {
          void handleDecodedPayload(decodedText);
        },
        () => {
          // Ignore per-frame decode misses
        }
      );

      if (isMountedRef.current) {
        setCameraActive(true);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('notallowed')) {
        setCameraError(
          "Accès à la caméra refusé. Autorisez la caméra dans votre navigateur ou importez une image contenant le QR code ci-dessous."
        );
      } else {
        setCameraError(
          "Aucune caméra disponible ou accès impossible (vérifiez HTTPS / localhost). Utilisez l'import d'image ci-dessous."
        );
      }
      setCameraActive(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanError(null);
    setIsDecodingFile(true);

    try {
      await stopCameraSafely();
      const fileScanner = new Html5Qrcode('safema-qr-file-decoder');
      const decodedText = await fileScanner.scanFile(file, false);
      fileScanner.clear();
      await handleDecodedPayload(decodedText);
    } catch {
      setScanError(
        "Impossible de lire un QR code valide dans cette image. Vérifiez la netteté de l'image ou essayez un autre fichier."
      );
    } finally {
      setIsDecodingFile(false);
      e.target.value = '';
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#102B46]">
          Scanner un QR code de zone
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Scannez le panneau à l’entrée d’un département pour consulter immédiatement ses consignes
          et EPI obligatoires.
        </p>
      </div>

      {/* Camera Scanner Card */}
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-[#087E8B]/10 text-[#087E8B] flex items-center justify-center">
              <Camera className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-heading text-base font-bold text-[#102B46]">
                Scanner via caméra / webcam
              </h2>
              <p className="text-xs text-slate-500">Fonctionne sur localhost ou HTTPS</p>
            </div>
          </div>

          {!cameraActive ? (
            <Button onClick={() => void startCamera()}>
              <Camera className="h-4 w-4" />
              Activer la caméra
            </Button>
          ) : (
            <Button variant="outline" onClick={() => void stopCameraSafely()}>
              <CameraOff className="h-4 w-4" />
              Arrêter la caméra
            </Button>
          )}
        </div>

        {/* Camera viewport */}
        <div className="relative rounded-xl overflow-hidden bg-[#102B46]/5 border border-slate-200 min-h-[260px] flex items-center justify-center">
          <div id={QR_READER_ELEMENT_ID} className="w-full" />
          {!cameraActive && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
              <QrCode className="h-12 w-12 text-[#087E8B]/60 mb-2" />
              <p className="text-sm font-medium text-[#102B46]">
                Aperçu caméra inactif
              </p>
              <p className="text-xs text-slate-500 max-w-xs mt-1">
                Cliquez sur « Activer la caméra » ou importez une image contenant un QR code.
              </p>
            </div>
          )}
        </div>

        {cameraError && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <AlertTriangle className="h-4 w-4 text-[#F59E0B] shrink-0 mt-0.5" />
            <span>{cameraError}</span>
          </div>
        )}

        {scanError && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-900">
            <ShieldAlert className="h-4 w-4 text-[#DC2626] shrink-0 mt-0.5" />
            <span>{scanError}</span>
          </div>
        )}

        {/* Hidden element used for file decoding */}
        <div id="safema-qr-file-decoder" className="hidden" />

        {/* Image Upload Fallback */}
        <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#102B46]">
              Importer une image contenant un QR code
            </p>
            <p className="text-xs text-slate-500">
              Utile sur ordinateur sans webcam ou avec un QR code téléchargé depuis l’espace HSE.
            </p>
          </div>
          <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#102B46] text-white text-sm font-medium hover:bg-[#193d61] cursor-pointer shrink-0">
            <ImageUp className="h-4 w-4 text-[#21C4C3]" />
            <span>{isDecodingFile ? 'Analyse en cours...' : 'Choisir une image QR'}</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => void handleImageUpload(e)}
              className="hidden"
            />
          </label>
        </div>
      </Card>

      {/* Jury Quick Demo Zone Jump */}
      <Card className="bg-white">
        <div className="flex items-start gap-2.5 mb-3">
          <Info className="h-4 w-4 text-[#087E8B] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-heading text-sm font-bold text-[#102B46]">
              Accès rapide démonstration (simulation de scan)
            </h2>
            <p className="text-xs text-slate-500">
              Sélectionnez une zone pour simuler immédiatement le passage de son QR code d’entrée.
            </p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {zones.map((z) => {
            const dept = departments.find((d) => d.id === z.departmentId);
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => navigate(`/zones/${z.id}`)}
                className="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-[#087E8B] hover:bg-[#F1F7FA] text-left cursor-pointer transition-colors"
              >
                <div>
                  <p className="text-sm font-bold text-[#102B46]">{z.name}</p>
                  <p className="text-xs text-slate-500">{dept?.name}</p>
                </div>
                <QrCode className="h-4 w-4 text-[#087E8B]" />
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
};
