import React from 'react';
import { ProjectItem } from '../data/portfolioData';

/**
 * Clean architectural / IDE preview plates rendered in crisp HTML & inline SVG
 * with full light and dark theme parity.
 */
export const ProjectPlate: React.FC<{ type: ProjectItem['visualType']; compact?: boolean }> = ({
  type,
  compact = false,
}) => {
  if (type === 'schemes') {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#eef3fb] dark:bg-[#0d1422] border border-[#dce4f0] dark:border-[#1f2b3f] rounded-xl flex flex-col justify-between ${
          compact ? 'h-44 p-4' : 'h-60 sm:h-64 p-5'
        }`}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-[#475569] dark:text-[#94a3b8]">
          <span>EN · தமிழ்</span>
          <span>47 verified schemes</span>
        </div>

        <div className="my-auto space-y-2.5">
          <div className="bg-white dark:bg-[#131d2e] border border-[#dce4f0] dark:border-[#243249] rounded-lg px-3.5 py-2.5 flex items-center justify-between">
            <div>
              <div className="text-[12px] font-semibold text-[#0e1116] dark:text-[#f1f5f9]">
                Post-Matric Scholarship
              </div>
              <div className="text-[11px] text-[#64748b] dark:text-[#94a3b8]">
                Tamil Nadu · UG / PG / Research
              </div>
            </div>
            <span className="font-mono text-[11px] font-medium text-[#1d4ed8] dark:text-[#60a5fa]">
              Eligible
            </span>
          </div>
          <div className="bg-white dark:bg-[#131d2e] border border-[#dce4f0] dark:border-[#243249] rounded-lg px-3.5 py-2.5 flex items-center justify-between">
            <div>
              <div className="text-[12px] font-semibold text-[#0e1116] dark:text-[#f1f5f9]">
                Central Sector Scheme
              </div>
              <div className="text-[11px] text-[#64748b] dark:text-[#94a3b8]">
                Checklist PDF · 7-day reminder
              </div>
            </div>
            <span className="font-mono text-[11px] text-[#475569] dark:text-[#cbd5e1]">
              JWT Saved
            </span>
          </div>
          {!compact && (
            <div className="grid grid-cols-3 gap-2 pt-1">
              {['Spring Boot 3', 'React 18 + Vite', 'MySQL 8'].map((label) => (
                <div
                  key={label}
                  className="bg-white/85 dark:bg-[#111927] border border-[#dce4f0] dark:border-[#243249] rounded-md px-2.5 py-1.5 text-[10px] font-mono text-[#475569] dark:text-[#cbd5e1] truncate"
                >
                  {label}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-[#64748b] dark:text-[#94a3b8]">
          <span>Eligibility Engine</span>
          <span>Swagger / OpenAPI 3</span>
        </div>
      </div>
    );
  }

  if (type === 'legal') {
    const stages = ['Ingest', 'Segment', 'Classify', 'BM25+FAISS', 'Generate', 'Verify'];
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#101622] dark:bg-[#080d16] text-[#f3f5f9] border border-[#1e293b] dark:border-[#1f2b3f] rounded-xl flex flex-col justify-between ${
          compact ? 'h-44 p-4' : 'h-60 sm:h-64 p-5'
        }`}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-[#94a3b8]">
          <span>RAG Pipeline</span>
          <span>FastAPI · PyMuPDF</span>
        </div>

        <div className="my-auto space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {stages.map((stage, idx) => (
              <div
                key={stage}
                className={`rounded-md px-2.5 py-2 border text-[11px] font-mono flex items-center justify-between ${
                  idx === 3 || idx === 5
                    ? 'bg-[#2563eb]/25 border-[#60a5fa]/50 text-[#e0ebff]'
                    : 'bg-white/[0.04] border-white/10 text-[#cbd5e1]'
                }`}
              >
                <span className="truncate">{stage}</span>
                <span className="text-[10px] opacity-60 ml-1">0{idx + 1}</span>
              </div>
            ))}
          </div>

          {!compact && (
            <div className="border-t border-white/10 pt-3 flex items-center justify-between text-[11px] text-[#cbd5e1]">
              <span>Dense vector + lexical hybrid clause grounding</span>
              <span className="font-mono text-[#93c5fd]">pytest</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-[#94a3b8]">
          <span>Sentence Transformers</span>
          <span>React + TypeScript UI</span>
        </div>
      </div>
    );
  }

  if (type === 'decision') {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#f2f5f9] dark:bg-[#0d1422] border border-[#dce4f0] dark:border-[#1f2b3f] rounded-xl flex flex-col justify-between ${
          compact ? 'h-44 p-4' : 'h-60 sm:h-64 p-5'
        }`}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-[#475569] dark:text-[#94a3b8]">
          <span>Scenario Comparison</span>
          <span>10+ dynamic models</span>
        </div>

        <div className="my-auto">
          <svg viewBox="0 0 320 116" className="w-full h-24" fill="none">
            <line
              x1="20"
              y1="22"
              x2="300"
              y2="22"
              stroke="currentColor"
              className="text-[#dce4f0] dark:text-[#233146]"
              strokeDasharray="3 4"
            />
            <line
              x1="20"
              y1="58"
              x2="300"
              y2="58"
              stroke="currentColor"
              className="text-[#dce4f0] dark:text-[#233146]"
              strokeDasharray="3 4"
            />
            <line
              x1="20"
              y1="94"
              x2="300"
              y2="94"
              stroke="currentColor"
              className="text-[#cbd5e1] dark:text-[#334155]"
            />
            <path
              d="M24 86 C 72 78, 108 62, 160 54 C 212 46, 250 32, 296 20"
              stroke="#3b82f6"
              strokeWidth="2.25"
              strokeLinecap="round"
            />
            <path
              d="M24 90 C 78 86, 118 76, 160 69 C 210 60, 248 56, 296 46"
              stroke="#64748b"
              strokeWidth="1.75"
              strokeDasharray="5 4"
              strokeLinecap="round"
            />
            <circle cx="160" cy="54" r="3.5" fill="#3b82f6" />
            <circle cx="296" cy="20" r="3.5" fill="#3b82f6" />
            <circle cx="296" cy="46" r="3" fill="#64748b" />
            <text
              x="24"
              y="16"
              fill="#64748b"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              Modeled outcome
            </text>
            <text
              x="214"
              y="16"
              fill="#3b82f6"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              Baseline vs Twin
            </text>
          </svg>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-[#64748b] dark:text-[#94a3b8]">
          <span>REST APIs · Spring Boot</span>
          <span>MySQL · Postman</span>
        </div>
      </div>
    );
  }

  const compactConfig: Record<
    Exclude<ProjectItem['visualType'], 'schemes' | 'legal' | 'decision'>,
    { kicker: string; lines: [string, string][]; foot: string }
  > = {
    blog: {
      kicker: 'CRUD REST Platform',
      lines: [
        ['POST /api/articles', 'Create'],
        ['GET /api/articles', 'Optimized'],
        ['PUT / DELETE /{id}', 'MySQL'],
      ],
      foot: 'React · Spring Boot',
    },
    instagram: {
      kicker: 'Component Architecture',
      lines: [
        ['Stories + ViewStory', 'Interactive'],
        ['Feed + Post Cards', 'Modular'],
        ['Profile + Suggestions', 'db.json'],
      ],
      foot: 'React · JavaScript',
    },
    expense: {
      kicker: 'OOP Domain Model',
      lines: [
        ['Account & Ledger', 'Core'],
        ['Income / Expense', 'Transaction'],
        ['ReportGenerator', 'Summaries'],
      ],
      foot: 'Java OOP',
    },
    'contact-api': {
      kicker: 'Spring Boot MVC',
      lines: [
        ['ContactController', 'HTTP Layer'],
        ['ContactService', 'Business'],
        ['ContactRepository', 'JPA Data'],
      ],
      foot: 'Java · Spring Data JPA',
    },
    weather: {
      kicker: 'Async API Client',
      lines: [
        ['OpenWeather REST', 'fetch()'],
        ['async / await state', 'Non-blocking'],
        ['Responsive layout', 'Mobile / Web'],
      ],
      foot: 'HTML · CSS · JS',
    },
    utilities: {
      kicker: 'Front-End Trio',
      lines: [
        ['Stopwatch App', 'Intervals'],
        ['Tic-Tac-Toe', 'Game Logic'],
        ['Responsive Landing', 'Grid CSS'],
      ],
      foot: 'Vanilla JS · Responsive',
    },
  };

  const cfg = compactConfig[type];

  return (
    <div
      className="w-full h-36 bg-[#f2f5f9] dark:bg-[#0d1422] border border-[#dce4f0] dark:border-[#1f2b3f] rounded-lg p-3.5 flex flex-col justify-between"
      aria-hidden="true"
    >
      <div className="text-[10px] font-mono text-[#64748b] dark:text-[#94a3b8]">{cfg.kicker}</div>
      <div className="space-y-1.5">
        {cfg.lines.map(([left, right]) => (
          <div
            key={left}
            className="flex items-center justify-between text-[11px] bg-white dark:bg-[#131d2e] border border-[#e2e7f0] dark:border-[#243249] rounded px-2.5 py-1"
          >
            <span className="font-mono text-[#0e1116] dark:text-[#e2e8f0] truncate">{left}</span>
            <span className="text-[10px] text-[#64748b] dark:text-[#94a3b8] shrink-0 ml-2">
              {right}
            </span>
          </div>
        ))}
      </div>
      <div className="text-[10px] font-mono text-[#475569] dark:text-[#94a3b8]">{cfg.foot}</div>
    </div>
  );
};

/**
 * Right-column Hero Profile Card summarizing Pavithra's engineering background,
 * core stack, and standout builds without code-editor chrome.
 */
export const HeroDossierCard: React.FC = () => {
  return (
    <div className="w-full h-full bg-white/86 dark:bg-[#0b1120]/76 backdrop-blur-md border border-[#d6e0ec] dark:border-white/12 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_10px_34px_rgba(15,23,42,0.06)] dark:shadow-[0_16px_42px_rgba(0,0,0,0.42)]">
      <div>
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#e2e8f0] dark:border-white/10">
          <div>
            <p className="text-xs font-mono text-[#1d4ed8] dark:text-[#93c5fd] mb-1">
              Profile snapshot
            </p>
            <h2 className="text-xl font-semibold tracking-tight text-[#0e1116] dark:text-[#f8fafc]">
              Pavithra B
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#94a3b8] mt-0.5">
              B.E. Electronics &amp; Communication · 2026
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="font-mono text-lg font-semibold text-[#0e1116] dark:text-[#f8fafc] tabular-figures">
              8.6
            </span>
            <p className="text-[11px] text-[#64748b] dark:text-[#94a3b8]">CGPA / 10</p>
          </div>
        </div>

        <div className="divide-y divide-[#e8edf4] dark:divide-white/8">
          <div className="py-4 grid grid-cols-[104px_1fr] gap-4 items-baseline">
            <span className="text-xs font-mono text-[#64748b] dark:text-[#94a3b8]">Core stack</span>
            <p className="text-sm text-[#0e1116] dark:text-[#e2e8f0] leading-relaxed">
              Java · Spring Boot · React · JavaScript · MySQL
            </p>
          </div>
          <div className="py-4 grid grid-cols-[104px_1fr] gap-4 items-baseline">
            <span className="text-xs font-mono text-[#64748b] dark:text-[#94a3b8]">Tools</span>
            <p className="text-sm text-[#0e1116] dark:text-[#e2e8f0] leading-relaxed">
              Git · GitHub · Postman · IntelliJ IDEA · VS Code
            </p>
          </div>
          <div className="py-4 grid grid-cols-[104px_1fr] gap-4 items-baseline">
            <span className="text-xs font-mono text-[#64748b] dark:text-[#94a3b8]">Flagship live</span>
            <div>
              <a
                href="https://government-schemes-nine.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#1d4ed8] dark:text-[#93c5fd] hover:underline underline-offset-4"
              >
                Scholarship Finder (EN / தமிழ்)
              </a>
              <p className="text-xs text-[#64748b] dark:text-[#94a3b8] mt-1">
                47 verified schemes · Spring Boot &amp; MySQL
              </p>
            </div>
          </div>
          <div className="py-4 grid grid-cols-[104px_1fr] gap-4 items-baseline">
            <span className="text-xs font-mono text-[#64748b] dark:text-[#94a3b8]">Latest repo</span>
            <div>
              <a
                href="https://github.com/pavithra-0313/Legal_Document_Explainer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#0e1116] dark:text-[#e2e8f0] hover:text-[#1d4ed8] dark:hover:text-[#93c5fd] hover:underline underline-offset-4"
              >
                Legal Document Explainer
              </a>
              <p className="text-xs text-[#64748b] dark:text-[#94a3b8] mt-1">
                Structured clause analysis &amp; verification
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-4 mt-2 border-t border-[#e2e8f0] dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748b] dark:text-[#94a3b8]">
        <span>Sri Venkateswaraa College of Technology</span>
        <span className="font-mono text-[#0e1116] dark:text-[#e2e8f0]">Tamil Nadu, India</span>
      </div>
    </div>
  );
};
