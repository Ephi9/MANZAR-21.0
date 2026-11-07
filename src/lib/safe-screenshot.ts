/**
 * Safely opens a payment proof screenshot without using deprecated document writing methods
 * or exposing the window to Open Redirect / DOM XSS vulnerabilities.
 */
export function openSafeScreenshot(url: string | null | undefined, title?: string): void {
  if (!url) return;
  void title;

  const trimmed = url.trim();
  const isImageDataUri = /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(trimmed);
  const isSafeRelativePath =
    /^\/(uploads|images|proofs)\/[\w.-]+$/.test(trimmed) ||
    (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.startsWith('/\\') && !trimmed.includes(':'));

  if (!isImageDataUri && !isSafeRelativePath) {
    console.warn('Rejected opening invalid or unsafe screenshot URL format.');
    return;
  }

  if (isImageDataUri) {
    try {
      const [header, base64Data] = trimmed.split(',');
      const mimeMatch = header.match(/:(.*?);/);
      const mimeType = mimeMatch ? mimeMatch[1] : 'image/png';
      const binaryStr = atob(base64Data);
      const len = binaryStr.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryStr.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: mimeType });
      const blobUrl = URL.createObjectURL(blob);
      window.open(blobUrl, '_blank', 'noopener,noreferrer');
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
      return;
    } catch (err) {
      console.error('Failed to parse image data URI into blob:', err);
    }
  }

  window.open(trimmed, '_blank', 'noopener,noreferrer');
}

