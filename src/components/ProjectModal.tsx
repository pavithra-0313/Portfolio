import React, { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectPlate } from './ProjectVisuals';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090d14]/70 backdrop-blur-[3px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0e1420] border border-[#dce4f0] dark:border-[#1f2b3f] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#0e1420]/95 backdrop-blur border-b border-[#e2e6ec] dark:border-[#1f2b3f]">
          <div className="flex items-center gap-2 text-xs text-[#64748b] dark:text-[#94a3b8] min-w-0">
            <span className="whitespace-nowrap">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-figures whitespace-nowrap">{project.year}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline truncate">{project.sourceLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#4b5563] dark:text-[#94a3b8] hover:text-[#0e1116] dark:hover:text-white hover:bg-[#eff2f6] dark:hover:bg-[#1a2436] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          <div>
            <h2
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0e1116] dark:text-[#f8fafc] headline-balance"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4b5563] dark:text-[#cbd5e1]">
              {project.overview}
            </p>
          </div>

          <ProjectPlate type={project.visualType} compact={false} />

          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-6 py-4 border-y border-[#e2e6ec] dark:border-[#1f2b3f]">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="text-lg font-semibold font-mono text-[#0e1116] dark:text-[#f8fafc] tabular-figures">
                    {metric.value}
                  </div>
                  <div className="text-xs text-[#64748b] dark:text-[#94a3b8] mt-0.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold text-[#0e1116] dark:text-[#f1f5f9] mb-3">
              Key engineering highlights
            </h3>
            <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#374151] dark:text-[#cbd5e1]">
              {project.highlights.map((item) => (
                <li key={item} className="grid grid-cols-[12px_1fr] gap-3 items-baseline">
                  <span
                    className="text-[#1d4ed8] dark:text-[#60a5fa] font-mono text-xs"
                    aria-hidden="true"
                  >
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-[#e2e6ec] dark:border-[#1f2b3f]">
            <h3 className="text-sm font-semibold text-[#0e1116] dark:text-[#f1f5f9] mb-2">
              Technologies used
            </h3>
            <p className="text-sm leading-relaxed text-[#4b5563] dark:text-[#94a3b8] font-mono">
              {project.stack.join(' · ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                Open live site
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  project.liveUrl
                    ? 'border border-[#cbd2dc] dark:border-[#2a3952] text-[#0e1116] dark:text-[#e2e8f0] hover:bg-[#f4f6f9] dark:hover:bg-[#162032]'
                    : 'bg-[#0e1116] dark:bg-[#f1f5f9] hover:bg-[#1f2937] dark:hover:bg-white text-white dark:text-[#0e1116]'
                }`}
              >
                <Github className="w-4 h-4" />
                View source on GitHub
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium text-[#4b5563] dark:text-[#94a3b8] hover:text-[#0e1116] dark:hover:text-white hover:bg-[#eff2f6] dark:hover:bg-[#1a2436] transition-colors whitespace-nowrap shrink-0 cursor-pointer ml-auto"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
