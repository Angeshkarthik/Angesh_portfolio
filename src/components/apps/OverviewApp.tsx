import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import { AppId } from '../OSWindow';

interface OverviewAppProps {
  onOpenApp: (id: AppId) => void;
  onOpenProject: (projectId: string) => void;
  onCopyEmail: () => void;
  copied: boolean;
}

export function OverviewApp({
  onOpenApp,
  onOpenProject,
  onCopyEmail,
  copied,
}: OverviewAppProps) {
  const { profile, telemetryStats, projects } = PORTFOLIO;

  return (
    <div className="space-y-7">
      {/* Identity Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1A1916]/15 pb-5">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-[#1A1916] bg-[#D94826] font-mono text-lg font-bold text-[#FBF8F3] shadow-[3px_3px_0px_#1A1916]">
            {profile.initials}
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1A1916] sm:text-3xl">
              {profile.name}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#3D3932]">
              <span className="font-medium">{profile.roleTitle}</span>
              <span className="text-[#5C564D]">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#D94826]" />
                {profile.location}
              </span>
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-[#1A1916] bg-[#EDE6D9] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#1A1916]">
          <span className="h-2 w-2 rounded-full bg-[#D94826]" />
          {profile.availability}
        </span>
      </div>

      {/* Editorial Headline & Summary */}
      <div className="max-w-3xl">
        <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-[#1A1916] sm:text-4xl">
          {profile.heroHeadlineLead}{' '}
          <span className="font-serif-display italic font-normal text-[#D94826]">
            {profile.heroHeadlineSerif}
          </span>{' '}
          {profile.heroHeadlineTail}
        </h2>
        <p className="mt-4 text-[15px] leading-[1.7] text-[#3D3932] sm:text-base">
          {profile.heroSubcopy}
        </p>

        {/* Target Roles */}
        <div className="mt-4 flex flex-wrap gap-2">
          {profile.targetRoles.map((role) => (
            <span
              key={role}
              className="rounded-lg border border-[#1E4ED8]/35 bg-[#1E4ED8]/10 px-3 py-1 font-mono text-xs font-semibold text-[#1E4ED8]"
            >
              {role}
            </span>
          ))}
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {telemetryStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-[#1A1916]/25 bg-[#F4EFE6] p-4"
          >
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5C564D]">
              {stat.label}
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-[#1A1916]">
              {stat.value}
            </div>
            <div className="mt-1 text-xs leading-snug text-[#3D3932]">
              {stat.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Primary Action Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onOpenApp('projects')}
          className="os-pill-btn inline-flex items-center gap-2 rounded-lg bg-[#1A1916] px-4 py-2.5 text-sm font-semibold text-[#FBF8F3] cursor-pointer"
        >
          <span>Explore Projects</span>
          <ArrowRight className="h-4 w-4 text-[#D94826]" />
        </button>

        <button
          type="button"
          onClick={() => onOpenApp('credentials')}
          className="os-pill-btn inline-flex items-center gap-2 rounded-lg bg-[#F4EFE6] px-4 py-2.5 text-sm font-semibold text-[#1A1916] cursor-pointer"
        >
          <Sparkles className="h-4 w-4 text-[#1E4ED8]" />
          <span>Education &amp; Certs</span>
        </button>

        <a
          href={profile.resumeUrl}
          download="Angesh_Karthik_S_Resume.pdf"
          className="os-pill-btn inline-flex items-center gap-2 rounded-lg bg-[#D94826] px-4 py-2.5 text-sm font-semibold text-[#FBF8F3]"
        >
          <Download className="h-4 w-4" />
          <span>Download Resume</span>
        </a>

        <button
          type="button"
          onClick={onCopyEmail}
          className="inline-flex max-w-full items-center gap-2 rounded-lg border border-[#1A1916]/35 bg-[#FBF8F3] px-3.5 py-2.5 font-mono text-xs font-medium text-[#3D3932] hover:border-[#1A1916] hover:text-[#1A1916] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 shrink-0 text-[#D94826]" />
              <span className="truncate text-[#D94826]">Copied Email</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 shrink-0" />
              <span className="truncate">{profile.email}</span>
            </>
          )}
        </button>
      </div>

      {/* Quick Project Highlights Grid */}
      <div className="border-t border-[#1A1916]/15 pt-6">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5C564D]">
            Featured Projects — Click to Inspect
          </h3>
          <button
            type="button"
            onClick={() => onOpenApp('projects')}
            className="font-mono text-xs font-semibold text-[#1E4ED8] hover:underline cursor-pointer"
          >
            View all ({projects.length}) →
          </button>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {projects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => onOpenProject(proj.id)}
              className="group flex flex-col justify-between rounded-xl border border-[#1A1916]/25 bg-[#F4EFE6] p-4 text-left transition hover:border-[#1A1916] hover:bg-[#EDE6D9]/70 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#D94826]">
                    {proj.code} · {proj.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#5C564D] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1A1916]" />
                </div>
                <div className="mt-1.5 text-base font-bold text-[#1A1916]">
                  {proj.title}
                </div>
                <p className="mt-1 text-sm leading-snug text-[#3D3932]">
                  {proj.subtitle}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {proj.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#1A1916]/15 bg-[#FBF8F3] px-2 py-0.5 font-mono text-[11px] text-[#3D3932]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Links Footer */}
      <div className="flex flex-wrap items-center gap-5 border-t border-[#1A1916]/15 pt-4 font-mono text-xs font-medium text-[#3D3932]">
        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 hover:text-[#D94826]"
        >
          GitHub <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 hover:text-[#1E4ED8]"
        >
          LinkedIn <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a
          href={profile.links.leetcode}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 hover:text-[#D94826]"
        >
          LeetCode <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
