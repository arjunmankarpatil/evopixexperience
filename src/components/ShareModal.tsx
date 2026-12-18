import React, { useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  currentSpread: number;
  spreadTitle: string;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  currentSpread,
  spreadTitle,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?page=${currentSpread}`
      : `https://evopix.in?page=${currentSpread}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#F8F5EE] text-[#1C1B18] border border-black/15 shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono-tech text-[11px] text-black/55">
              evopix.in · Spread {String(currentSpread).padStart(2, '0')}
            </p>
            <h2
              id="share-modal-title"
              className="mt-1 font-editorial text-xl font-semibold tracking-tight"
            >
              Share “{spreadTitle}”
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="p-2 rounded-lg text-black/60 hover:text-black hover:bg-black/8 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-3 text-sm text-black/70 leading-relaxed">
          Send a direct link to this spread or visit <span className="font-semibold text-black">evopix.in</span> to explore EvoPix for Android.
        </p>

        <div className="mt-4 flex items-center gap-2 rounded-xl bg-black/6 border border-black/10 p-1.5 pl-3">
          <span className="flex-1 truncate font-mono-tech text-xs text-black/75">
            {shareUrl}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#1C1B18] text-[#F8F5EE] text-xs font-medium hover:bg-black transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Link'}</span>
          </button>
        </div>

        <div className="mt-5 pt-4 border-t border-black/10 flex items-center justify-between">
          <span className="text-xs text-black/55">
            Offline Photoshop-style studio for Android
          </span>
          <a
            href="https://evopix.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Visit evopix.in</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
