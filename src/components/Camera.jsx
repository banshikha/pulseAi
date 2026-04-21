import { useRef, useState, useEffect } from 'react';
import { Video, VideoOff, ChevronRight, AlertCircle, Eye, Sun, Glasses } from 'lucide-react';

export default function Camera({ onNext }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [isLive, setIsLive] = useState(false);
  const [error, setError] = useState('');
  const [faceDetected, setFaceDetected] = useState(false);

  const startCamera = async () => {
    setError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 640, height: 480 },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsLive(true);
      // Simulate face detection after 2s
      setTimeout(() => setFaceDetected(true), 2000);
    } catch (err) {
      setError(
        err.name === 'NotAllowedError'
          ? 'Camera access denied. Please allow camera permissions and try again.'
          : err.name === 'NotFoundError'
          ? 'No camera found on this device.'
          : 'Could not access camera. Please try again.'
      );
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setIsLive(false);
    setFaceDetected(false);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-1">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Face Verification</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Position your face within the frame below</p>
      </div>

      {/* Oval Camera Frame */}
      <div className="flex items-start gap-4">
        {/* Side hints */}
        <div className="flex flex-col gap-3 pt-16 flex-shrink-0">
          {[
            { icon: Eye, label: 'Center your face', ok: isLive },
            { icon: Sun, label: 'Good lighting', ok: isLive },
            { icon: Glasses, label: 'No accessories', ok: false },
          ].map(({ icon: Icon, label, ok }) => (
            <div key={label} className="flex items-center gap-2">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-500 ${ok ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 dark:bg-gray-700 text-gray-400'}`}>
                <Icon size={12} />
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">{label}</span>
            </div>
          ))}
        </div>

        {/* Oval */}
        <div className="flex-1 flex flex-col items-center">
          <div className="relative">
            {/* Gradient border wrapper */}
            <div
              className="relative"
              style={{
                width: '200px',
                height: '240px',
                borderRadius: '50%',
                padding: '3px',
                background: isLive
                  ? 'linear-gradient(135deg, #0ea5e9, #3b82f6, #ec4899)'
                  : 'linear-gradient(135deg, #cbd5e1, #94a3b8)',
              }}
            >
              {/* Inner video container */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  background: '#0f172a',
                  position: 'relative',
                }}
              >
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: 'scaleX(-1)',
                  }}
                />

                {/* Placeholder when off */}
                {!isLive && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                    <VideoOff size={32} className="text-gray-500" />
                    <span className="text-xs text-gray-500">Camera Off</span>
                  </div>
                )}

                {/* Dashed face guide overlay */}
                {isLive && (
                  <div
                    className="absolute"
                    style={{
                      inset: '16px',
                      borderRadius: '50%',
                      border: '2px dashed rgba(255,255,255,0.5)',
                      pointerEvents: 'none',
                    }}
                  />
                )}
              </div>

              {/* LIVE badge */}
              {isLive && (
                <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500 shadow-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span className="text-white text-xs font-bold tracking-wide">LIVE</span>
                </div>
              )}

              {/* Face detected indicator */}
              {faceDetected && (
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500 shadow-lg">
                  <span className="text-white text-xs font-semibold">Face Detected</span>
                </div>
              )}
            </div>
          </div>

          {/* Scanning line animation when live */}
          {isLive && (
            <div className="mt-2 text-xs text-sky-500 dark:text-sky-400 font-medium animate-pulse">
              Scanning...
            </div>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-3">
        {!isLive ? (
          <button
            onClick={startCamera}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 active:scale-95 transition-all shadow-md shadow-sky-200 dark:shadow-sky-900"
          >
            <Video size={16} />
            Start Camera
          </button>
        ) : (
          <button
            onClick={stopCamera}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold text-sm hover:bg-gray-200 dark:hover:bg-gray-700 active:scale-95 transition-all"
          >
            <VideoOff size={16} />
            Stop
          </button>
        )}

        {isLive && (
          <button
            onClick={() => { stopCamera(); onNext(); }}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-pink-500 text-white font-semibold text-sm hover:opacity-90 active:scale-95 transition-all shadow-md"
          >
            Continue
            <ChevronRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
