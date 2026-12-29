import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Phone,
  Search,
  Send,
  Sun,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  MARQUEE_ITEMS,
  PROFILE,
  PROJECTS,
  PROOF_METRICS,
  ProjectCategory,
  ProjectItem,
  SKILL_GROUPS,
} from './data/portfolioData';
import { HeroDossierCard, ProjectPlate } from './components/ProjectVisuals';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';

type ThemeMode = 'dark' | 'light';

const SPACE_BG_DARK = '/src/assets/images/space_stars_dark_1798543183443.jpg';
const SPACE_BG_LIGHT = '/src/assets/images/space_stars_light_1798543182446.jpg';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI & Backend', 'Web Apps', 'Java'];

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const [senderName, setSenderName] = useState('');
  const [senderCompany, setSenderCompany] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const featuredProjects = useMemo(() => PROJECTS.filter((p) => p.featured), []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.stack.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((curr) => (curr === field ? null : curr));
    }, 2200);
  };

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    const subjectParts = ['Opportunity for Pavithra B'];
    if (senderCompany.trim()) subjectParts.push(`— ${senderCompany.trim()}`);
    const subject = subjectParts.join(' ');
    const lines = [
      senderName.trim()
        ? `Hi Pavithra,\n\nI am ${senderName.trim()}${senderCompany.trim() ? ` from ${senderCompany.trim()}` : ''}.`
        : 'Hi Pavithra,',
      '',
      senderMessage.trim() ||
        'I reviewed your software engineering portfolio and would like to connect regarding an entry-level opportunity.',
      '',
      'Best regards,',
      senderName.trim() || '',
    ];
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    window.location.href = mailtoUrl;
    setFormNotice('Draft prepared in your email app. You can also copy the email address directly above.');
  };

  return (
    <div className="min-h-screen bg-[#f4f7fb] dark:bg-[#050810] text-[#0e1116] dark:text-[#eef2f7] flex flex-col transition-colors duration-200 relative">
      {/* Full-viewport science & space starry backdrop + measured scrim for legibility */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <img
          src={theme === 'dark' ? SPACE_BG_DARK : SPACE_BG_LIGHT}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-90 dark:opacity-80 scale-[1.01] transition-opacity duration-300"
        />
        <div
          className={`absolute inset-0 transition-colors duration-200 ${
            theme === 'dark'
              ? 'bg-gradient-to-b from-[#050810]/58 via-[#060a14]/72 to-[#050810]/88'
              : 'bg-gradient-to-b from-[#f4f7fb]/45 via-[#f4f7fb]/68 to-[#f4f7fb]/86'
          }`}
        />
        <div className="absolute inset-0 celestial-arcs" />
        {theme === 'dark' && <div className="absolute inset-0 starfield-dust opacity-45" />}
      </div>

      {/* Top Navigation Bar — Clean 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#f4f7fb]/78 dark:bg-[#050810]/74 backdrop-blur-md border-b border-[#dce2ec] dark:border-white/10 transition-colors">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#0e1116] dark:text-[#f8fafc] whitespace-nowrap shrink-0"
          >
            {PROFILE.shortName}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569] dark:text-[#94a3b8]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#0e1116] dark:hover:text-white underline-offset-8 hover:underline decoration-[#94a3b8] dark:decoration-[#475569] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Theme toggle + Resume CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg border border-[#d6dde8] dark:border-[#243249] bg-white/80 dark:bg-[#111927]/80 hover:border-[#94a3b8] dark:hover:border-[#475569] text-xs font-medium text-[#0e1116] dark:text-[#e2e8f0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Resume
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0e1116] dark:text-[#e2e8f0] hover:bg-[#e5e9f0] dark:hover:bg-[#1a2436] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#dce2ec] dark:border-[#1c2638] bg-white dark:bg-[#0e1420] px-5 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-sm font-medium text-[#0e1116] dark:text-[#e2e8f0] hover:text-[#1d4ed8] dark:hover:text-[#60a5fa] border-b border-[#eef1f5] dark:border-[#1c2638] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setResumeOpen(true);
              }}
              className="mt-3 w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#1d4ed8] dark:bg-[#2563eb] text-white text-sm font-medium cursor-pointer"
            >
              View Resume PDF
            </button>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split Section letting the Milky Way starry sky shine through */}
        <section className="relative overflow-hidden border-b border-[#dce2ec]/90 dark:border-white/10">
          {/* Higher-clarity cosmic sky hero layer */}
          <div className="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
            <img
              src={theme === 'dark' ? SPACE_BG_DARK : SPACE_BG_LIGHT}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-95 dark:opacity-95"
            />
            <div
              className={`absolute inset-0 ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-[#050810]/78 via-[#060a14]/52 to-[#050810]/36'
                  : 'bg-gradient-to-r from-[#f4f7fb]/82 via-[#f4f7fb]/55 to-[#f4f7fb]/38'
              }`}
            />
            <div
              className={`absolute inset-0 ${
                theme === 'dark'
                  ? 'bg-gradient-to-t from-[#050810]/90 via-transparent to-[#050810]/40'
                  : 'bg-gradient-to-t from-[#f4f7fb]/85 via-transparent to-[#f4f7fb]/30'
              }`}
            />
          </div>

          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-12 sm:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="font-mono text-xs sm:text-sm font-medium text-[#1d4ed8] dark:text-[#60a5fa] mb-3">
                  {PROFILE.role} · Java, Spring Boot &amp; React
                </p>
                <h1 className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-[#0e1116] dark:text-[#f8fafc] headline-balance">
                  {PROFILE.headline}
                </h1>
                <p className="mt-5 text-[16px] leading-[1.68] text-[#334155] dark:text-[#cbd5e1] max-w-[60ch]">
                  {PROFILE.summary}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore done projects
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/90 dark:bg-[#111927]/85 border border-[#cbd2dc] dark:border-[#2a3952] hover:border-[#0e1116] dark:hover:border-[#60a5fa] text-[#0e1116] dark:text-[#f1f5f9] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-4 h-4" />
                    Download CV
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-[#cbd5e1]/80 dark:border-[#243249] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#334155] dark:text-[#cbd5e1]">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#1d4ed8] dark:hover:text-[#60a5fa] transition-colors whitespace-nowrap"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#1d4ed8] dark:hover:text-[#60a5fa] transition-colors whitespace-nowrap"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="inline-flex items-center gap-1.5 hover:text-[#1d4ed8] dark:hover:text-[#60a5fa] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" />
                    ) : (
                      <Mail className="w-4 h-4" />
                    )}
                    {copiedField === 'email' ? 'Email copied' : PROFILE.email}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex">
                <HeroDossierCard />
              </div>
            </div>

            {/* Full-width 4-column Proof Strip */}
            <div className="mt-12 sm:mt-14 pt-8 border-t border-[#cbd5e1]/80 dark:border-[#243249] grid grid-cols-2 md:grid-cols-4 gap-8">
              {PROOF_METRICS.map((item) => (
                <div key={item.label}>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0e1116] dark:text-[#f8fafc] tabular-figures">
                      {item.value}
                    </span>
                    <span className="font-mono text-xs text-[#64748b] dark:text-[#94a3b8]">
                      {item.unit}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#475569] dark:text-[#94a3b8]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quiet Typographic Ribbon Divider */}
        <div
          className="marquee-container overflow-hidden border-b border-[#dce2ec] dark:border-white/10 bg-white/70 dark:bg-[#070b14]/65 backdrop-blur-sm py-3.5"
          aria-hidden="true"
        >
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-6 px-3 text-xs font-mono text-[#475569] dark:text-[#94a3b8] whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="text-[#cbd5e1] dark:text-[#334155]">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Selected & Done Projects Section */}
        <section id="projects" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#dce2ec] dark:border-[#1c2638]">
            <div>
              <p className="text-xs font-mono text-[#1d4ed8] dark:text-[#60a5fa] mb-2">
                01. Selected Work
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0e1116] dark:text-[#f8fafc] headline-balance">
                Done projects &amp; engineering builds
              </h2>
            </div>
            <p className="text-sm text-[#475569] dark:text-[#94a3b8] max-w-md leading-relaxed">
              Built from my resume and public GitHub repositories. Select any project to inspect its architecture, features, and verified links.
            </p>
          </div>

          {/* Featured 3-Project Bento Showcase */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {featuredProjects.map((project, index) => {
              const isPrimary = index === 0;
              return (
                <article
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`group bg-white/90 dark:bg-[#0e1420]/90 backdrop-blur-sm border border-[#dce2ec] dark:border-[#1f2b3f] hover:border-[#94a3b8] dark:hover:border-[#3b82f6]/60 rounded-2xl p-6 transition-colors cursor-pointer flex flex-col justify-between shadow-[0_1px_2px_rgba(14,17,22,0.03)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.2)] ${
                    isPrimary ? 'lg:col-span-7' : index === 1 ? 'lg:col-span-5' : 'lg:col-span-12'
                  }`}
                >
                  {isPrimary || index === 1 ? (
                    <>
                      <div>
                        <ProjectPlate type={project.visualType} compact={index === 1} />
                        <div className="mt-5 flex items-center gap-2 text-xs text-[#64748b] dark:text-[#94a3b8]">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-figures">{project.year}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.sourceLabel}</span>
                        </div>
                        <h3 className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight text-[#0e1116] dark:text-[#f8fafc] group-hover:text-[#1d4ed8] dark:group-hover:text-[#60a5fa] transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569] dark:text-[#cbd5e1]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#e8edf4] dark:border-[#1f2b3f] flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-mono text-[#64748b] dark:text-[#94a3b8]">
                          {project.stack.slice(0, 4).join(' · ')}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa] whitespace-nowrap">
                          Inspect build
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      <div className="lg:col-span-5">
                        <ProjectPlate type={project.visualType} compact />
                      </div>
                      <div className="lg:col-span-7 flex flex-col justify-between h-full">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#64748b] dark:text-[#94a3b8]">
                            <span>{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-figures">{project.year}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.sourceLabel}</span>
                          </div>
                          <h3 className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight text-[#0e1116] dark:text-[#f8fafc] group-hover:text-[#1d4ed8] dark:group-hover:text-[#60a5fa] transition-colors">
                            {project.title}
                          </h3>
                          <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569] dark:text-[#cbd5e1]">
                            {project.summary}
                          </p>
                        </div>
                        <div className="mt-5 pt-4 border-t border-[#e8edf4] dark:border-[#1f2b3f] flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs font-mono text-[#64748b] dark:text-[#94a3b8]">
                            {project.stack.join(' · ')}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa] whitespace-nowrap">
                            Inspect build
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Filterable Complete Project Directory */}
          <div className="mt-14">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-[#0e1116] dark:text-[#f8fafc]">
                  Complete project archive
                </h3>
                <p className="text-sm text-[#64748b] dark:text-[#94a3b8] mt-1 tabular-figures">
                  Showing {filteredProjects.length} of {PROJECTS.length} completed projects
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Interactive Segmented Filter Control */}
                <div
                  role="tablist"
                  aria-label="Filter projects by category"
                  className="inline-flex items-center gap-1 p-1 bg-[#e9edf3] dark:bg-[#111927] border border-[#dce2ec] dark:border-[#1f2b3f] rounded-lg overflow-x-auto"
                >
                  {CATEGORIES.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-white dark:bg-[#1e293b] text-[#0e1116] dark:text-[#f8fafc] shadow-sm'
                            : 'text-[#475569] dark:text-[#94a3b8] hover:text-[#0e1116] dark:hover:text-white'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                {/* Search Input */}
                <label className="relative block sm:w-56">
                  <span className="sr-only">Search projects by title or technology</span>
                  <Search
                    className="w-4 h-4 text-[#64748b] dark:text-[#94a3b8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by stack or name..."
                    className="w-full h-9 pl-9 pr-3 text-xs bg-white/90 dark:bg-[#0e1420]/90 border border-[#dce2ec] dark:border-[#1f2b3f] rounded-lg text-[#0e1116] dark:text-[#f1f5f9] placeholder:text-[#64748b] dark:placeholder:text-[#64748b] focus:border-[#2563eb] dark:focus:border-[#60a5fa] focus:outline-none transition-colors"
                  />
                </label>
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="bg-white/90 dark:bg-[#0e1420]/90 border border-[#dce2ec] dark:border-[#1f2b3f] rounded-xl p-10 text-center">
                <p className="text-sm font-medium text-[#0e1116] dark:text-[#f1f5f9]">
                  No projects match that filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-3 text-sm font-medium text-[#1d4ed8] dark:text-[#60a5fa] hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    onClick={() => setActiveProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveProject(project);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className="group bg-white/90 dark:bg-[#0e1420]/90 backdrop-blur-sm border border-[#dce2ec] dark:border-[#1f2b3f] hover:border-[#94a3b8] dark:hover:border-[#3b82f6]/60 rounded-xl p-5 flex flex-col justify-between transition-colors cursor-pointer"
                  >
                    <div>
                      <ProjectPlate type={project.visualType} compact />
                      <div className="mt-4 flex items-center gap-2 text-xs text-[#64748b] dark:text-[#94a3b8]">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-figures">{project.year}</span>
                      </div>
                      <h4 className="mt-1.5 text-base font-semibold text-[#0e1116] dark:text-[#f8fafc] group-hover:text-[#1d4ed8] dark:group-hover:text-[#60a5fa] transition-colors leading-snug">
                        {project.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#cbd5e1]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-[#e8edf4] dark:border-[#1f2b3f] flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-[#64748b] dark:text-[#94a3b8] truncate">
                        {project.stack.slice(0, 3).join(' · ')}
                      </span>
                      <div className="flex items-center gap-2.5 shrink-0">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa] hover:underline whitespace-nowrap"
                          >
                            Live
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${project.title} GitHub repository`}
                            className="text-[#475569] dark:text-[#94a3b8] hover:text-[#0e1116] dark:hover:text-white"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Experience Section */}
        <section
          id="experience"
          className="bg-white/68 dark:bg-[#070b14]/62 backdrop-blur-md border-y border-[#dce2ec] dark:border-white/10"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="pb-8 border-b border-[#dce2ec] dark:border-[#1c2638]">
              <p className="text-xs font-mono text-[#1d4ed8] dark:text-[#60a5fa] mb-2">
                02. Experience
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0e1116] dark:text-[#f8fafc]">
                Internships &amp; team delivery
              </h2>
            </div>

            <div className="divide-y divide-[#dce2ec] dark:divide-[#1c2638]">
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10"
                >
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs text-[#64748b] dark:text-[#94a3b8] tabular-figures">
                      {exp.period}
                    </p>
                    <h3 className="mt-1.5 text-xl font-semibold text-[#0e1116] dark:text-[#f8fafc]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#1d4ed8] dark:text-[#60a5fa]">
                      {exp.company}
                    </p>
                    <p className="mt-1 text-xs text-[#64748b] dark:text-[#94a3b8]">{exp.focus}</p>
                  </div>

                  <div className="lg:col-span-8">
                    <ul className="space-y-3 text-[15px] leading-relaxed text-[#334155] dark:text-[#cbd5e1]">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet} className="grid grid-cols-[12px_1fr] gap-3 items-baseline">
                          <span
                            className="font-mono text-xs text-[#1d4ed8] dark:text-[#60a5fa]"
                            aria-hidden="true"
                          >
                            —
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#dce2ec] dark:border-[#1c2638]">
            <div>
              <p className="text-xs font-mono text-[#1d4ed8] dark:text-[#60a5fa] mb-2">
                03. Technical Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0e1116] dark:text-[#f8fafc]">
                Stack &amp; engineering toolkit
              </h2>
            </div>
            <p className="text-sm text-[#475569] dark:text-[#94a3b8] max-w-md leading-relaxed">
              Practical technologies applied across Java backend services, React frontends, MySQL databases, and everyday Git workflows.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="flex flex-col bg-white/80 dark:bg-[#0e1420]/80 backdrop-blur-sm border border-[#dce2ec] dark:border-[#1f2b3f] rounded-xl p-5"
              >
                <h3 className="text-lg font-semibold text-[#0e1116] dark:text-[#f8fafc]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#64748b] dark:text-[#94a3b8] leading-relaxed">
                  {group.description}
                </p>
                <ul className="mt-5 divide-y divide-[#e8edf4] dark:divide-[#1f2b3f] border-t border-[#e8edf4] dark:border-[#1f2b3f]">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="py-2.5 text-sm text-[#0e1116] dark:text-[#e2e8f0] font-medium"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications Section */}
        <section
          id="education"
          className="bg-white/68 dark:bg-[#070b14]/62 backdrop-blur-md border-y border-[#dce2ec] dark:border-white/10"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Education Column */}
            <div className="lg:col-span-7">
              <div className="pb-6 border-b border-[#dce2ec] dark:border-[#1c2638]">
                <p className="text-xs font-mono text-[#1d4ed8] dark:text-[#60a5fa] mb-2">
                  04. Education
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-[#0e1116] dark:text-[#f8fafc]">
                  Academic background
                </h2>
              </div>

              <div className="divide-y divide-[#dce2ec] dark:divide-[#1c2638]">
                {EDUCATION.map((item) => (
                  <div
                    key={item.degree}
                    className="py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-[#0e1116] dark:text-[#f8fafc]">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm text-[#475569] dark:text-[#cbd5e1]">
                        {item.institution}
                      </p>
                      <p className="mt-1 font-mono text-xs text-[#64748b] dark:text-[#94a3b8] tabular-figures">
                        {item.period}
                      </p>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <span className="font-mono text-lg font-medium text-[#0e1116] dark:text-[#f8fafc] tabular-figures">
                        {item.scoreValue}
                      </span>
                      <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">
                        {item.scoreLabel}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Recognition Column */}
            <div className="lg:col-span-5">
              <div className="pb-6 border-b border-[#dce2ec] dark:border-[#1c2638]">
                <p className="text-xs font-mono text-[#1d4ed8] dark:text-[#60a5fa] mb-2">
                  05. Credentials
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-[#0e1116] dark:text-[#f8fafc]">
                  Certifications &amp; honors
                </h2>
              </div>

              <ul className="divide-y divide-[#dce2ec] dark:divide-[#1c2638]">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.title} className="py-4 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#0e1116] dark:text-[#f1f5f9]">
                        {cert.title}
                      </p>
                      <p className="text-xs text-[#64748b] dark:text-[#94a3b8] mt-0.5">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="text-xs text-[#475569] dark:text-[#94a3b8] whitespace-nowrap shrink-0">
                      {cert.category}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-mono text-[#1d4ed8] dark:text-[#60a5fa] mb-2">
                06. Contact
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0e1116] dark:text-[#f8fafc] headline-balance">
                Ready to contribute to your engineering team.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#475569] dark:text-[#cbd5e1] max-w-[52ch]">
                {PROFILE.focusNote}
              </p>

              <div className="mt-8 divide-y divide-[#dce2ec] dark:divide-[#1c2638] border-y border-[#dce2ec] dark:border-[#1c2638]">
                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-[#0e1116] dark:text-[#f1f5f9] hover:text-[#1d4ed8] dark:hover:text-[#60a5fa] truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d6dde8] dark:border-[#243249] bg-white/90 dark:bg-[#0e1420] hover:border-[#94a3b8] dark:hover:border-[#475569] text-xs font-medium text-[#0e1116] dark:text-[#e2e8f0] shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1d4ed8] dark:text-[#60a5fa]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">Phone</p>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="font-mono text-sm font-medium text-[#0e1116] dark:text-[#f1f5f9] hover:text-[#1d4ed8] dark:hover:text-[#60a5fa] tabular-figures"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d6dde8] dark:border-[#243249] bg-white/90 dark:bg-[#0e1420] hover:border-[#94a3b8] dark:hover:border-[#475569] text-xs font-medium text-[#0e1116] dark:text-[#e2e8f0] shrink-0 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1d4ed8] dark:text-[#60a5fa]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Phone className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">Profiles</p>
                    <p className="text-sm text-[#0e1116] dark:text-[#f1f5f9]">{PROFILE.location}</p>
                  </div>
                  <div className="flex items-center gap-4 text-sm font-medium">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0e1116] dark:text-[#f1f5f9] hover:text-[#1d4ed8] dark:hover:text-[#60a5fa] inline-flex items-center gap-1"
                    >
                      GitHub
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0e1116] dark:text-[#f1f5f9] hover:text-[#1d4ed8] dark:hover:text-[#60a5fa] inline-flex items-center gap-1"
                    >
                      LinkedIn
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <form
                onSubmit={handleComposeMail}
                className="bg-white/92 dark:bg-[#0e1420]/92 backdrop-blur-md border border-[#dce2ec] dark:border-[#1f2b3f] rounded-2xl p-6 sm:p-7 space-y-5 shadow-[0_1px_3px_rgba(14,17,22,0.04)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.25)]"
              >
                <div>
                  <h3 className="text-lg font-semibold text-[#0e1116] dark:text-[#f8fafc]">
                    Send a message
                  </h3>
                  <p className="text-sm text-[#64748b] dark:text-[#94a3b8] mt-1">
                    Opens a pre-filled email draft to {PROFILE.email}.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-medium text-[#334155] dark:text-[#cbd5e1] block mb-1.5">
                      Your name
                    </span>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Recruiter or hiring manager"
                      className="w-full h-10 px-3 text-sm bg-[#f4f6f9] dark:bg-[#090d14] border border-[#dce2ec] dark:border-[#1f2b3f] rounded-lg text-[#0e1116] dark:text-[#f1f5f9] placeholder:text-[#64748b] focus:bg-white dark:focus:bg-[#0b1019] focus:border-[#2563eb] dark:focus:border-[#60a5fa] focus:outline-none transition-colors"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-[#334155] dark:text-[#cbd5e1] block mb-1.5">
                      Company / Team
                    </span>
                    <input
                      type="text"
                      value={senderCompany}
                      onChange={(e) => setSenderCompany(e.target.value)}
                      placeholder="Optional"
                      className="w-full h-10 px-3 text-sm bg-[#f4f6f9] dark:bg-[#090d14] border border-[#dce2ec] dark:border-[#1f2b3f] rounded-lg text-[#0e1116] dark:text-[#f1f5f9] placeholder:text-[#64748b] focus:bg-white dark:focus:bg-[#0b1019] focus:border-[#2563eb] dark:focus:border-[#60a5fa] focus:outline-none transition-colors"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-medium text-[#334155] dark:text-[#cbd5e1] block mb-1.5">
                    Message
                  </span>
                  <textarea
                    rows={4}
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder="Share role details, interview schedule, or a project question..."
                    className="w-full p-3 text-sm bg-[#f4f6f9] dark:bg-[#090d14] border border-[#dce2ec] dark:border-[#1f2b3f] rounded-lg text-[#0e1116] dark:text-[#f1f5f9] placeholder:text-[#64748b] focus:bg-white dark:focus:bg-[#0b1019] focus:border-[#2563eb] dark:focus:border-[#60a5fa] focus:outline-none transition-colors resize-none"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    Draft email
                  </button>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="text-sm font-medium text-[#475569] dark:text-[#94a3b8] hover:text-[#0e1116] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Preview resume PDF
                  </button>
                </div>

                {formNotice && (
                  <p className="text-xs text-[#1d4ed8] dark:text-[#93c5fd] bg-[#eff6ff] dark:bg-[#172554]/50 border border-[#dbeafe] dark:border-[#1e3a8a] rounded-lg px-3.5 py-2.5">
                    {formNotice}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#dce2ec] dark:border-white/10 bg-white/72 dark:bg-[#060a12]/72 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748b] dark:text-[#94a3b8]">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#projects" className="hover:text-[#0e1116] dark:hover:text-white transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-[#0e1116] dark:hover:text-white transition-colors">
              Experience
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="hover:text-[#0e1116] dark:hover:text-white transition-colors"
            >
              Resume PDF
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0e1116] dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0e1116] dark:hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
