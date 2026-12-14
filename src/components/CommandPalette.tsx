import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Copy,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolio';

interface CommandItem {
  id: string;
  label: string;
  group: string;
  hint?: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  dark: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopyText: (value: string, label: string) => void;
}

export function CommandPalette({
  open,
  dark,
  onClose,
  onToggleTheme,
  onSelectProject,
  onCopyText,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const commands = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = [
      {
        id: 'nav-projects',
        label: 'Jump to Projects',
        group: 'Navigation',
        hint: '#projects',
        action: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-experience',
        label: 'Jump to Experience & Research',
        group: 'Navigation',
        hint: '#experience',
        action: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-recognition',
        label: 'Jump to Hackathons & Recognition',
        group: 'Navigation',
        hint: '#recognition',
        action: () => {
          document.getElementById('recognition')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-skills',
        label: 'Jump to Technical Arsenal & Education',
        group: 'Navigation',
        hint: '#skills',
        action: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
    ];

    const actionCommands: CommandItem[] = [
      {
        id: 'act-email',
        label: `Copy Email (${PROFILE.email})`,
        group: 'Quick Actions',
        hint: 'Clipboard',
        action: () => {
          onCopyText(PROFILE.email, 'Email');
          onClose();
        },
      },
      {
        id: 'act-github',
        label: 'Open GitHub Profile (anuj-sharma7)',
        group: 'Quick Actions',
        hint: 'External',
        action: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Quick Actions',
        hint: 'External',
        action: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-theme',
        label: dark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        group: 'Quick Actions',
        hint: 'Theme',
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    const projectCommands: CommandItem[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      label: project.title,
      group: 'Architecture Deep-Dives',
      hint: project.category,
      action: () => {
        onSelectProject(project);
        onClose();
      },
    }));

    return [...navCommands, ...actionCommands, ...projectCommands];
  }, [dark, onClose, onCopyText, onSelectProject, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, jump to sections, or run an action..."
            className="w-full bg-transparent text-sm text-zinc-900 placeholder-zinc-400 outline-none dark:text-zinc-100"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-200"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-zinc-500">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.action}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                    isActive
                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    {item.group === 'Navigation' && <Terminal className="h-3.5 w-3.5 shrink-0 opacity-70" />}
                    {item.group === 'Architecture Deep-Dives' && (
                      <FolderGit2 className="h-3.5 w-3.5 shrink-0 opacity-70" />
                    )}
                    {item.id === 'act-email' && <Copy className="h-3.5 w-3.5 shrink-0 opacity-70" />}
                    {(item.id === 'act-github' || item.id === 'act-linkedin') && (
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
                    )}
                    {item.id === 'act-theme' &&
                      (dark ? (
                        <Sun className="h-3.5 w-3.5 shrink-0 opacity-70" />
                      ) : (
                        <Moon className="h-3.5 w-3.5 shrink-0 opacity-70" />
                      ))}
                    <span className="truncate font-medium">{item.label}</span>
                  </div>
                  {item.hint && (
                    <span className="ml-3 shrink-0 font-mono text-[11px] text-zinc-400">
                      {item.hint}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 px-4 py-2 text-[11px] text-zinc-500 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <span>↑↓ navigate</span>
            <span>↵ select</span>
            <span>esc close</span>
          </div>
          <span className="flex items-center gap-1 font-mono">
            <Mail className="h-3 w-3" />
            {PROFILE.handle}
          </span>
        </div>
      </div>
    </div>
  );
}
