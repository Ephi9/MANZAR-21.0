'use client';

import { useState, useEffect } from 'react';

export function useWebGLSupport() {
  const [support, setSupport] = useState<{ supported: boolean | null; tier: 0 | 1 | 2 | 3 | null }>({
    supported: null,
    tier: null,
  });

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      
      if (!gl) {
        setSupport({ supported: false, tier: 0 });
        return;
      }

      const isWebGL2 = canvas.getContext('webgl2') !== null;
      let tier: 1 | 2 | 3 = 1;

      if (isWebGL2) {
        tier = 2;
        const glContext = gl as WebGLRenderingContext;
        const maxTextureSize = glContext.getParameter(glContext.MAX_TEXTURE_SIZE);
        if (maxTextureSize >= 8192) {
            tier = 3;
        }
      }

      setSupport({ supported: true, tier });
    } catch (e) {
      setSupport({ supported: false, tier: 0 });
    }
  }, []);

  return support;
}
