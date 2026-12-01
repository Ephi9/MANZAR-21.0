'use client';

import * as React from 'react';

export function IdProofInput({ label, onFile }: { label: string; onFile: (file: File) => void }) {
  const video = React.useRef<HTMLVideoElement>(null);
  const stream = React.useRef<MediaStream | null>(null);
  const [open, setOpen] = React.useState(false);
  const [error, setError] = React.useState('');
  const [name, setName] = React.useState('');
  const stop = React.useCallback(() => {
    stream.current?.getTracks().forEach((track) => track.stop());
    stream.current = null;
    setOpen(false);
  }, []);
  React.useEffect(() => () => stream.current?.getTracks().forEach((track) => track.stop()), []);
  function select(file?: File) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setError('Choose a document smaller than 5 MB.'); return; }
    setError(''); setName(file.name); onFile(file);
  }
  async function camera() {
    setError('');
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
      setOpen(true);
    } catch { setError('Camera unavailable or permission denied. You can upload an image instead.'); }
  }
  React.useEffect(() => {
    if (open && video.current) video.current.srcObject = stream.current;
  }, [open]);
  function capture() {
    const source = video.current;
    if (!source?.videoWidth) return;
    const canvas = document.createElement('canvas');
    canvas.width = source.videoWidth; canvas.height = source.videoHeight;
    canvas.getContext('2d')?.drawImage(source, 0, 0);
    canvas.toBlob((blob) => { if (blob) select(new File([blob], 'id-camera.jpg', { type: 'image/jpeg' })); stop(); }, 'image/jpeg', 0.9);
  }
  return <div className="space-y-2 text-sm">
    <label className="block">{label}<input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(e) => select(e.target.files?.[0])} className="block mt-2 max-w-full" /></label>
    <button type="button" onClick={camera} className="underline">Take photo</button>
    {name && <p>{name}</p>}
    {error && <p role="alert">{error}</p>}
    {open && <div className="space-y-2"><video ref={video} autoPlay playsInline muted className="w-full rounded-2xl" aria-label={`${label} camera preview`} /><button type="button" onClick={capture} className="underline mr-4">Capture photo</button><button type="button" onClick={stop} className="underline">Cancel camera</button></div>}
  </div>;
}
