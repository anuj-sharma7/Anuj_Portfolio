import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { EngineeringTelemetry } from './components/EngineeringTelemetry';
import { Hero3DVisual } from './components/Hero3DVisual';
import { Navbar } from './components/Navbar';
import { NeuralBackground } from './components/NeuralBackground';
import { ProjectModal } from './components/ProjectModal';
import { TiltGlassCard } from './components/TiltGlassCard';
import {
  ACHIEVEMENTS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SKILL_GROUPS,
} from './data/portfolio';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Applied AI & ML',
  'Systems & Quant',
  'Full-Stack & Product',
  'Geospatial & Edge',
];

const HERO_ROLES = [
  'Systems, Full-Stack & Applied AI Engineer',
  'Deep RL & Mobile Edge Computing Researcher',
  'Low-Latency Quant & Production ML Builder',
];

export function App() {
  const [dark, setDark] = useState(true);
  const [roleIndex, setRoleIndex] = useState(0);
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const [contactName, setContactName] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [dark]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % HERO_ROLES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const handleCopy = useCallback(
    async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
        setCopiedField(label);
        showToast(`${label} copied to clipboard`);
        window.setTimeout(() => {
          setCopiedField((prev) => (prev === label ? null : prev));
        }, 1800);
      } catch {
        showToast(`Could not copy ${label}`);
      }
    },
    [showToast]
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      contactSubject.trim() || `Portfolio Inquiry from ${contactName.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Anuj,\n\n${contactMessage.trim()}\n\nBest,\n${contactName.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    showToast('Opening your email client...');
  };

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-hidden bg-zinc-50 text-zinc-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100"
    >
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-400"
      />

      {/* Interactive Neural Constellation Background */}
      <NeuralBackground dark={dark} />

      {/* Ambient Background Mesh Orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/15" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/10" />
      </div>

      <Navbar
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      <main className="bg-grid-pattern relative z-10">
        {/* HERO SECTION */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <div className="glass-panel clip-chamfer-sm mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200/80 px-3.5 py-1.5 font-mono text-xs text-zinc-600 shadow-sm dark:border-zinc-800/80 dark:text-zinc-300">
                <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                <span>{PROFILE.availability}</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-6xl dark:text-zinc-50">
                {PROFILE.name}
              </h1>
              <div className="mt-3 h-7 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={HERO_ROLES[roleIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-400 bg-clip-text font-mono text-base font-semibold text-transparent sm:text-lg"
                  >
                    {HERO_ROLES[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
              <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
                {PROFILE.subheadline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                {PROFILE.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="clip-chamfer-sm inline-flex items-center gap-2 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/10 transition-all hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                >
                  Explore Systems & Projects
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel inline-flex items-center gap-2 rounded-xl border border-zinc-300/80 px-4 py-2.5 text-sm font-medium text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 dark:border-zinc-800 dark:text-zinc-200"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel inline-flex items-center gap-2 rounded-xl border border-zinc-300/80 px-4 py-2.5 text-sm font-medium text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 dark:border-zinc-800 dark:text-zinc-200"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'Email')}
                  className="glass-panel inline-flex items-center gap-2 rounded-xl border border-zinc-300/80 px-4 py-2.5 text-sm font-medium text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 dark:border-zinc-800 dark:text-zinc-200"
                >
                  {copiedField === 'Email' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                  {PROFILE.email}
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
              className="lg:col-span-5"
            >
              <Hero3DVisual />
            </motion.div>
          </div>

          {/* KEY IMPACT METRICS STRIP */}
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {PROFILE.metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltGlassCard chamfer className="p-5">
                  <div className="bg-gradient-to-r from-emerald-500 to-cyan-400 bg-clip-text font-mono text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    {metric.label}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {metric.detail}
                  </div>
                </TiltGlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ANIMATED TELEMETRY & GRAPHS */}
        <EngineeringTelemetry />

        {/* PROJECTS SECTION */}
        <section
          id="projects"
          className="mx-auto max-w-6xl border-t border-zinc-200/80 px-4 py-16 sm:px-6 dark:border-zinc-800/80"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Code2 className="h-4 w-4" />
                Selected Engineering & Research Systems
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                Projects & Production Deployments
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
                Click any project for an engineering deep-dive (problem statement, architecture, and
                outcomes) or jump directly to the live deployment and GitHub repository.
              </p>
            </div>

            <div className="glass-panel flex flex-wrap gap-1.5 rounded-xl border border-zinc-200/80 p-1 dark:border-zinc-800/80">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                const count =
                  category === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'text-white dark:text-zinc-950'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeFilterPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-zinc-900 dark:bg-emerald-500"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{category}</span>
                      <span className="font-mono text-[10px] opacity-70">{count}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.07 }}
              >
                <TiltGlassCard chamfer className="group h-full p-6">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                          {project.category}
                        </span>
                        <div className="flex items-center gap-2">
                          {project.badge && (
                            <span className="rounded-md border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] text-amber-700 dark:text-amber-300">
                              {project.badge}
                            </span>
                          )}
                          <span className="font-mono text-[11px] text-zinc-500">
                            {project.status}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-4 text-lg font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-emerald-600 dark:text-zinc-50 dark:group-hover:text-emerald-400">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {project.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-zinc-200/80 bg-zinc-50/80 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-400"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 6 && (
                          <span className="rounded-md border border-zinc-200/80 bg-zinc-50/80 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/80">
                            +{project.stack.length - 6}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 transition-colors hover:text-emerald-600 dark:text-zinc-100 dark:hover:text-emerald-400"
                      >
                        Architecture Deep-Dive
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50/90 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/90 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                          >
                            <Github className="h-3.5 w-3.5" />
                            Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-emerald-500"
                          >
                            Live
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltGlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE & RESEARCH SECTION */}
        <section
          id="experience"
          className="mx-auto max-w-6xl border-t border-zinc-200/80 px-4 py-16 sm:px-6 dark:border-zinc-800/80"
        >
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <Briefcase className="h-4 w-4" />
            Experience & Research
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            Research Internships & Engineering Roles
          </h2>

          <div className="relative mt-8 space-y-6 pl-6 before:absolute before:bottom-4 before:left-[7px] before:top-4 before:w-[2px] before:bg-gradient-to-b before:from-emerald-500 before:via-cyan-500/50 before:to-transparent">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                <span className="absolute -left-[23px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-emerald-400 bg-zinc-950 shadow-[0_0_12px_rgba(16,185,129,0.7)]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                </span>
                <TiltGlassCard className="p-6">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
                          {exp.role}
                        </h3>
                        <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                          {exp.type}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {exp.organization}
                      </p>
                    </div>
                    <div className="text-left font-mono text-xs text-zinc-500 sm:text-right dark:text-zinc-400">
                      <div>{exp.period}</div>
                      <div className="mt-0.5 flex items-center gap-1 sm:justify-end">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">{exp.summary}</p>

                  <ul className="mt-4 space-y-1.5">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-400"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-200/80 bg-zinc-50/80 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </TiltGlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* HACKATHONS & RECOGNITION */}
        <section
          id="recognition"
          className="mx-auto max-w-6xl border-t border-zinc-200/80 px-4 py-16 sm:px-6 dark:border-zinc-800/80"
        >
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <Award className="h-4 w-4" />
            National & International Recognition
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            Hackathons & Competitive Engineering
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.div
                key={item.event}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <TiltGlassCard chamfer className="h-full p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      {item.title}
                    </span>
                    <span className="rounded-md border border-zinc-200/80 bg-zinc-50/80 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-400">
                      {item.scale}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-zinc-950 dark:text-zinc-50">
                    {item.event}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.detail}
                  </p>
                </TiltGlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SKILLS & EDUCATION */}
        <section
          id="skills"
          className="mx-auto max-w-6xl border-t border-zinc-200/80 px-4 py-16 sm:px-6 dark:border-zinc-800/80"
        >
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Code2 className="h-4 w-4" />
                Technical Arsenal
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                Languages, Systems & ML Stack
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {SKILL_GROUPS.map((group) => (
                  <TiltGlassCard key={group.category} className="p-5">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {group.category}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-zinc-200/80 bg-zinc-50/80 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </TiltGlassCard>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <GraduationCap className="h-4 w-4" />
                Education
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                Academic Foundation
              </h2>

              <TiltGlassCard chamfer className="mt-6 p-6">
                <div className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  Expected May 2028
                </div>
                <h3 className="mt-1.5 text-lg font-bold text-zinc-950 dark:text-zinc-50">
                  Birla Institute of Technology, Mesra
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                  B.Tech in Computer Science
                </p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-zinc-200/80 bg-zinc-50/80 px-3 py-1 font-mono text-xs font-semibold text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-200">
                  CGPA: 7.63
                </div>
                <div className="mt-5 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    Core Coursework
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Data Structures & Algorithms, Design & Analysis of Algorithms, Operating
                    Systems, Database Management Systems.
                  </p>
                </div>
              </TiltGlassCard>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="mx-auto max-w-6xl border-t border-zinc-200/80 px-4 py-16 sm:px-6 dark:border-zinc-800/80"
        >
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Mail className="h-4 w-4" />
                Get in Touch
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                Let&apos;s Build High-Impact Systems
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Open to software engineering, quantitative systems, and applied AI / research
                internships or collaborations.
              </p>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'Email')}
                  className="glass-panel flex w-full max-w-md items-center justify-between rounded-xl border border-zinc-200/80 px-4 py-3 text-left text-sm transition-colors hover:border-emerald-500/40 dark:border-zinc-800/80"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-emerald-500" />
                    <span className="font-mono text-zinc-800 dark:text-zinc-200">
                      {PROFILE.email}
                    </span>
                  </span>
                  {copiedField === 'Email' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4 text-zinc-400" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'Phone')}
                  className="glass-panel flex w-full max-w-md items-center justify-between rounded-xl border border-zinc-200/80 px-4 py-3 text-left text-sm transition-colors hover:border-emerald-500/40 dark:border-zinc-800/80"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-emerald-500" />
                    <span className="font-mono text-zinc-800 dark:text-zinc-200">
                      {PROFILE.phone}
                    </span>
                  </span>
                  {copiedField === 'Phone' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4 text-zinc-400" />
                  )}
                </button>
              </div>
            </div>

            <TiltGlassCard chamfer className="p-6">
              <form onSubmit={handleContactSubmit} className="grid gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Recruiter / Founder / Collaborator"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    placeholder="SWE Internship / Research Collaboration / Project"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Tell me about the role, team, or problem you are working on..."
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-100"
                  />
                </div>
                <button
                  type="submit"
                  className="clip-chamfer-sm inline-flex items-center justify-center gap-2 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                >
                  <Send className="h-4 w-4" />
                  Send via Email Client
                </button>
              </form>
            </TiltGlassCard>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-zinc-200/80 bg-white/60 py-8 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6 dark:text-zinc-400">
          <div className="font-mono">
            © {new Date().getFullYear()} {PROFILE.name} · Built with React, TypeScript & Framer Motion
          </div>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="font-mono hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              Ctrl+K
            </button>
          </div>
        </div>
      </footer>

      <CommandPalette
        open={commandOpen}
        dark={dark}
        onClose={() => setCommandOpen(false)}
        onToggleTheme={() => setDark((d) => !d)}
        onSelectProject={(project) => setActiveProject(project)}
        onCopyText={handleCopy}
      />

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />

      {toast && (
        <div className="glass-panel fixed bottom-5 right-5 z-50 rounded-xl border border-emerald-500/40 px-4 py-2.5 font-mono text-xs text-emerald-400 shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
