import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Camera, ScanLine, CheckCircle2, XCircle, AlertTriangle,
  CameraOff, Keyboard, FlipHorizontal,
} from 'lucide-react';
import { useAdminStore } from '../../hooks/useAdminStore';
import { Html5Qrcode, Html5QrcodeSupportedFormats } from 'html5-qrcode';

type ScanStatus = 'idle' | 'approved' | 'already_in' | 'unverified' | 'not_found';
type InputMode = 'camera' | 'manual';
type FacingMode = 'environment' | 'user';

// Unique DOM id — prevents double-init bug when component remounts
const READER_ID = 'qr-scanner-reader-v2';

export const QRScanner: React.FC = () => {
  const [passId, setPassId] = useState('');
  const [scanResult, setScanResult] = useState<{ status: ScanStatus; message: string }>({ status: 'idle', message: '' });
  const [isProcessing, setIsProcessing] = useState(false);
  const [inputMode, setInputMode] = useState<InputMode>('manual'); // Default manual — camera starts on demand
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<FacingMode>('environment');
  const [isStarting, setIsStarting] = useState(false);

  const { scanAndVerify } = useAdminStore();
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const cooldownRef = useRef<string | null>(null);
  const resultTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // ── Process a scanned / typed pass ID ──────────────────────────
  const processPassId = useCallback(async (id: string) => {
    if (!id.trim() || isProcessing) return;
    setIsProcessing(true);
    setScanResult({ status: 'idle', message: '' });

    const result = await scanAndVerify(id.trim());
    if (!isMountedRef.current) return;
    setScanResult(result);
    setIsProcessing(false);

    if (resultTimeoutRef.current) clearTimeout(resultTimeoutRef.current);
    resultTimeoutRef.current = setTimeout(() => {
      if (isMountedRef.current) setScanResult({ status: 'idle', message: '' });
    }, result.status === 'approved' ? 5000 : 6000);
  }, [isProcessing, scanAndVerify]);

  // ── Stop Camera cleanly ─────────────────────────────────────────
  const stopCamera = useCallback(async () => {
    if (scannerRef.current) {
      try {
        const scanner = scannerRef.current;
        scannerRef.current = null;
        if (await scanner.isScanning?.()) {
          await scanner.stop();
        }
        scanner.clear();
      } catch {
        /* ignore errors on cleanup */
      }
    }
    if (isMountedRef.current) {
      setCameraActive(false);
      setIsStarting(false);
    }
  }, []);

  // ── Start Camera ────────────────────────────────────────────────
  const startCamera = useCallback(async (facing: FacingMode = facingMode) => {
    // Always stop any existing instance first
    await stopCamera();

    if (!isMountedRef.current) return;
    setCameraError(null);
    setIsStarting(true);
    setCameraActive(false);

    try {
      // Request permission explicitly first (especially for mobile)
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access is not supported in this browser. Please ensure you are using HTTPS or localhost.');
      }
      await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing } });

      if (!isMountedRef.current) return;

      const scanner = new Html5Qrcode(READER_ID, {
        formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
        verbose: false,
      });
      scannerRef.current = scanner;

      await scanner.start(
        { facingMode: facing },
        {
          fps: 12,
          qrbox: (vw, vh) => {
            const side = Math.min(vw, vh, 280);
            return { width: side, height: side };
          },
          aspectRatio: 1,
          disableFlip: false,
        },
        (decodedText) => {
          // Cooldown: ignore same QR within 3 seconds
          if (decodedText === cooldownRef.current) return;
          cooldownRef.current = decodedText;
          setTimeout(() => { cooldownRef.current = null; }, 3000);
          processPassId(decodedText);
        },
        () => { /* ignore non-QR frames silently */ }
      );

      if (isMountedRef.current) {
        setCameraActive(true);
        setIsStarting(false);
      }
    } catch (err) {
      if (!isMountedRef.current) return;
      const msg = err instanceof Error ? err.message : String(err);
      let friendly = `Camera error: ${msg}`;
      if (/permission|denied|not allowed/i.test(msg)) {
        friendly = 'Camera permission denied. Tap your browser address bar, allow camera access, then retry.';
      } else if (/notfound|no camera|overconstrained/i.test(msg)) {
        friendly = 'No camera found or the selected camera is unavailable. Try flipping camera or use Manual mode.';
      } else if (/https|secure/i.test(msg)) {
        friendly = 'Camera requires HTTPS. Make sure you are on a secure connection.';
      }
      setCameraError(friendly);
      setCameraActive(false);
      setIsStarting(false);
    }
  }, [facingMode, stopCamera, processPassId]);

  // ── Switch facing mode ──────────────────────────────────────────
  const flipCamera = useCallback(async () => {
    const next: FacingMode = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(next);
    if (cameraActive || isStarting) {
      await startCamera(next);
    }
  }, [facingMode, cameraActive, isStarting, startCamera]);

  // ── Cleanup on unmount or mode switch ──────────────────────────
  useEffect(() => {
    return () => {
      stopCamera();
      if (resultTimeoutRef.current) clearTimeout(resultTimeoutRef.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // When mode switches to manual, stop camera
  useEffect(() => {
    if (inputMode === 'manual') {
      stopCamera();
    }
  }, [inputMode, stopCamera]);

  // ── Manual submit ───────────────────────────────────────────────
  const handleManualScan = async (e: React.FormEvent) => {
    e.preventDefault();
    await processPassId(passId.trim());
    setPassId('');
  };

  // ── Result helpers ──────────────────────────────────────────────
  const STATUS_STYLES: Record<ScanStatus, string> = {
    idle: '',
    approved: 'bg-teal-950/60 border-teal-500/60 text-teal-200',
    already_in: 'bg-amber-950/60 border-amber-500/60 text-amber-200',
    unverified: 'bg-orange-950/60 border-orange-500/60 text-orange-200',
    not_found: 'bg-red-950/60 border-red-500/60 text-red-200',
  };

  const STATUS_ICON: Record<ScanStatus, React.ReactNode> = {
    idle: null,
    approved: <CheckCircle2 size={28} className="text-teal-400 flex-shrink-0" />,
    already_in: <AlertTriangle size={28} className="text-amber-400 flex-shrink-0" />,
    unverified: <AlertTriangle size={28} className="text-orange-400 flex-shrink-0" />,
    not_found: <XCircle size={28} className="text-red-400 flex-shrink-0" />,
  };

  return (
    <div className="bg-[#12192B] border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/15 text-teal-400 flex items-center justify-center border border-teal-500/20 flex-shrink-0">
            <ScanLine size={19} />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-white">Pass Verification</h2>
            <p className="text-slate-500 text-xs">Scan QR with camera or enter pass ID manually</p>
          </div>
        </div>

        {/* Mode toggle */}
        <div className="flex items-center gap-1 p-1 bg-[#080D18] rounded-xl border border-slate-700">
          <button
            onClick={() => setInputMode('camera')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${inputMode === 'camera' ? 'bg-teal-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            <Camera size={13} /> Camera
          </button>
          <button
            onClick={() => setInputMode('manual')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${inputMode === 'manual' ? 'bg-slate-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            <Keyboard size={13} /> Manual
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        {/* ── Camera Mode ─────────────────────────────────────────── */}
        {inputMode === 'camera' && (
          <div className="mb-4">
            {cameraError ? (
              <div className="rounded-xl bg-red-950/40 border border-red-500/40 p-5 text-center">
                <CameraOff size={30} className="text-red-400 mx-auto mb-2" />
                <p className="text-red-300 text-sm font-semibold mb-1">Camera Unavailable</p>
                <p className="text-red-400/80 text-xs leading-relaxed mb-3">{cameraError}</p>
                <button onClick={() => startCamera()} className="px-4 py-1.5 bg-red-600/30 border border-red-500/40 text-red-300 rounded-lg text-xs font-semibold hover:bg-red-600/50 transition-colors">
                  Retry Camera
                </button>
              </div>
            ) : (
              <div>
                {/* Viewfinder */}
                <div className="relative rounded-xl overflow-hidden border-2 border-teal-500/30 bg-black" style={{ minHeight: '280px' }}>
                  {/* html5-qrcode mounts its video here */}
                  <div id={READER_ID} className="w-full" style={{ minHeight: '280px' }} />

                  {/* Corner frame overlay */}
                  {cameraActive && (
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                      <div className="relative w-48 h-48 sm:w-56 sm:h-56">
                        <div className="absolute top-0 left-0 w-8 h-8" style={{ borderTop: '3px solid #2dd4bf', borderLeft: '3px solid #2dd4bf', borderRadius: '4px 0 0 0' }} />
                        <div className="absolute top-0 right-0 w-8 h-8" style={{ borderTop: '3px solid #2dd4bf', borderRight: '3px solid #2dd4bf', borderRadius: '0 4px 0 0' }} />
                        <div className="absolute bottom-0 left-0 w-8 h-8" style={{ borderBottom: '3px solid #2dd4bf', borderLeft: '3px solid #2dd4bf', borderRadius: '0 0 0 4px' }} />
                        <div className="absolute bottom-0 right-0 w-8 h-8" style={{ borderBottom: '3px solid #2dd4bf', borderRight: '3px solid #2dd4bf', borderRadius: '0 0 4px 0' }} />
                        <motion.div
                          className="absolute left-3 right-3 h-0.5 bg-teal-400/80"
                          style={{ boxShadow: '0 0 10px rgba(45,212,191,0.9)' }}
                          animate={{ top: ['5%', '90%', '5%'] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Loading spinner */}
                  {isStarting && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                      <div className="text-center">
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }} className="w-8 h-8 border-2 border-teal-400 border-t-transparent rounded-full mx-auto mb-2" />
                        <p className="text-teal-400 text-xs font-mono">Starting camera…</p>
                      </div>
                    </div>
                  )}

                  {/* Not started yet — prompt */}
                  {!cameraActive && !isStarting && !cameraError && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/70">
                      <button
                        onClick={() => startCamera()}
                        className="flex flex-col items-center gap-2 p-6 rounded-2xl bg-teal-600/20 border border-teal-500/40 hover:bg-teal-600/30 transition-colors group"
                      >
                        <Camera size={32} className="text-teal-400 group-hover:scale-110 transition-transform" />
                        <span className="text-teal-300 text-sm font-semibold">Tap to Start Camera</span>
                        <span className="text-slate-500 text-xs">Browser will ask for permission</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Camera controls bar */}
                <div className="flex items-center justify-between mt-2">
                  <span className="font-mono flex items-center gap-1.5 text-xs text-slate-500">
                    <span className={`w-2 h-2 rounded-full ${cameraActive ? 'bg-teal-400 animate-pulse' : 'bg-slate-600'}`} />
                    {cameraActive ? `${facingMode === 'environment' ? 'Rear' : 'Front'} camera — aim QR at frame` : 'Camera inactive'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={flipCamera}
                      title="Flip camera"
                      className="flex items-center gap-1 text-slate-500 hover:text-teal-400 transition-colors text-xs font-mono"
                    >
                      <FlipHorizontal size={14} />
                      {facingMode === 'environment' ? 'Front' : 'Rear'}
                    </button>
                    {cameraActive && (
                      <button onClick={stopCamera} className="text-slate-600 hover:text-red-400 transition-colors text-xs font-mono flex items-center gap-1">
                        <CameraOff size={13} /> Stop
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Manual Mode ─────────────────────────────────────────── */}
        {inputMode === 'manual' && (
          <form onSubmit={handleManualScan} className="mb-4">
            <div className="flex gap-2 sm:gap-3">
              <input
                type="text"
                placeholder="e.g. DV-GARBA-8492"
                value={passId}
                onChange={e => setPassId(e.target.value.toUpperCase())}
                disabled={isProcessing}
                className="flex-1 bg-[#080D18] border border-slate-700 rounded-xl px-4 py-3 text-white font-mono placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 disabled:opacity-50 text-sm uppercase"
                autoComplete="off"
                autoFocus
              />
              <button
                type="submit"
                disabled={isProcessing || !passId.trim()}
                className="bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 px-4 sm:px-5 rounded-xl transition-colors disabled:opacity-50 flex items-center gap-2 text-sm whitespace-nowrap"
              >
                {isProcessing
                  ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.6, repeat: Infinity, ease: 'linear' }} className="w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                  : <ScanLine size={16} />}
                <span className="hidden sm:inline">{isProcessing ? 'Checking…' : 'Verify'}</span>
              </button>
            </div>
          </form>
        )}

        {/* ── Scan Result ─────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {scanResult.status !== 'idle' ? (
            <motion.div
              key={scanResult.message}
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`flex items-center gap-3 p-4 rounded-xl border ${STATUS_STYLES[scanResult.status]} mt-2`}
            >
              {STATUS_ICON[scanResult.status]}
              <p className="font-body font-semibold text-sm leading-snug">{scanResult.message}</p>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center h-12 border border-dashed border-slate-800 rounded-xl bg-[#080D18]/40 mt-2"
            >
              <p className="text-slate-600 font-mono text-xs tracking-wider">
                {isProcessing ? 'Processing…' : 'Awaiting scan result'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
