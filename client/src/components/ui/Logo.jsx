import React, { useState } from 'react';
import { ScanFace } from 'lucide-react';

// Drop your own logo at client/public/logo.png (transparent background works
// best — this slot sits on both light and dark surfaces). Recommended size:
// a square image, at least 128x128px, exported with the background removed.
// Until that file exists, this falls back to the default icon mark so
// nothing breaks.
export default function Logo({ size = 36, iconSize = 20, className = '' }) {
  const [broken, setBroken] = useState(false);

  if (!broken) {
    return (
      <img
        src="/logo.png"
        alt="VitaDetect logo"
        style={{ height: size, width: size }}
        className={`rounded-xl object-contain ${className}`}
        onError={() => setBroken(true)}
      />
    );
  }

  return (
    <span
      style={{ height: size, width: size }}
      className={`flex items-center justify-center rounded-xl bg-primary text-white shadow-glow ${className}`}
    >
      <ScanFace size={iconSize} strokeWidth={2} />
    </span>
  );
}
