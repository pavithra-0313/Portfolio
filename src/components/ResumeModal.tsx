import React, { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090d14]/75 backdrop-blur-[3px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[88vh] flex flex-col bg-white dark:bg-[#0e1420] border border-[#dce4f0] dark:border-[#1f2b3f] rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#e2e6ec] dark:border-[#1f2b3f] bg-white dark:bg-[#0e1420]">
          <div className="min-w-0">
            <h2
              id="resume-modal-title"
              className="text-base font-semibold text-[#0e1116] dark:text-[#f8fafc] truncate"
            >
              {PROFILE.name} — Curriculum Vitae
            </h2>
            <p className="text-xs text-[#64748b] dark:text-[#94a3b8] truncate">
              B.E. Electronics &amp; Communication Engineering · 2026
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#cbd2dc] dark:border-[#2a3952] text-xs font-medium text-[#0e1116] dark:text-[#e2e8f0] hover:bg-[#f4f6f9] dark:hover:bg-[#162032] transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open PDF
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8] text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#4b5563] dark:text-[#94a3b8] hover:text-[#0e1116] dark:hover:text-white hover:bg-[#eff2f6] dark:hover:bg-[#1a2436] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#eff2f6] dark:bg-[#090d14] relative">
          <object
            data={PROFILE.resumeUrl}
            type="application/pdf"
            className="w-full h-full"
            aria-label="Pavithra B Resume PDF"
          >
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
              <p className="text-base font-medium text-[#0e1116] dark:text-[#f1f5f9]">
                Inline PDF preview is unavailable in this browser.
              </p>
              <p className="text-sm text-[#4b5563] dark:text-[#94a3b8] mt-1.5 max-w-md">
                Use the download or open button to view Pavithra B&apos;s complete one-page resume directly.
              </p>
              <div className="flex items-center gap-3 mt-5">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1d4ed8] text-white text-sm font-medium hover:bg-[#1e40af] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume PDF
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
};
