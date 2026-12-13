import {
  ArrowRight,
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
  onCopyEmail: () => void;
  copied: boolean;
}

export function OverviewApp({
  onOpenApp,
  onCopyEmail,
  copied,
}: OverviewAppProps) {
  const { profile, telemetryStats } = PORTFOLIO;

  return (
    <div className="space-y-5">
      {/* Identity Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1A1916]/15 pb-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border-[1.5px] border-[#1A1916] bg-[#D94826] font-mono text-base font-bold text-[#FBF8F3] shadow-[2px_2px_0px_#1A1916]">
            {profile.initials}
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#1A1916] sm:text-2xl">
              {profile.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#57534A]">
              <span>{profile.roleTitle}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-[#D94826]" />
                {profile.location}
              </span>
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1A1916] bg-[#EDE6D9] px-3 py-1 font-mono text-[10px] font-semibold text-[#1A1916]">
          <span className="h-2 w-2 rounded-full bg-[#D94826]" />
          {profile.availability}
        </span>
      </div>

      {/* Editorial Headline */}
      <div>
        <h2 className="text-2xl font-bold leading-[1.12] tracking-tight text-[#1A1916] sm:text-3xl">
          {profile.heroHeadlineLead}{' '}
          <span className="font-serif-display italic font-normal text-[#D94826]">
            {profile.heroHeadlineSerif}
          </span>{' '}
          {profile.heroHeadlineTail}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#57534A]">
          {profile.heroSubcopy}
        </p>

        {/* Target Roles */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {profile.targetRoles.map((role) => (
            <span
              key={role}
              className="rounded-md border border-[#1E4ED8]/35 bg-[#1E4ED8]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1E4ED8]"
            >
              {role}
            </span>
          ))}
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {telemetryStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-[#1A1916]/25 bg-[#F4EFE6] p-3"
          >
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#857F74]">
              {stat.label}
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-[#1A1916]">
              {stat.value}
            </div>
            <div className="mt-0.5 text-[11px] leading-tight text-[#57534A]">
              {stat.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => onOpenApp('projects')}
          className="os-pill-btn inline-flex items-center gap-2 rounded-lg bg-[#1A1916] px-4 py-2 font-mono text-xs font-semibold text-[#FBF8F3] cursor-pointer"
        >
          <span>Open Projects.app</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#D94826]" />
        </button>

        <button
          type="button"
          onClick={() => onOpenApp('credentials')}
          className="os-pill-btn inline-flex items-center gap-2 rounded-lg bg-[#F4EFE6] px-3.5 py-2 font-mono text-xs font-semibold text-[#1A1916] cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#1E4ED8]" />
          <span>Education &amp; Certs</span>
        </button>

        <a
          href={profile.resumeUrl}
          download="Angesh_Karthik_S_Resume.pdf"
          className="os-pill-btn inline-flex items-center gap-1.5 rounded-lg bg-[#D94826] px-3.5 py-2 font-mono text-xs font-semibold text-[#FBF8F3]"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Download Resume</span>
        </a>

        <button
          type="button"
          onClick={onCopyEmail}
          className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-[#1A1916]/30 bg-[#FBF8F3] px-3 py-2 font-mono text-xs text-[#57534A] hover:border-[#1A1916] hover:text-[#1A1916] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 shrink-0 text-[#D94826]" />
              <span className="truncate text-[#D94826]">Copied Email</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{profile.email}</span>
            </>
          )}
        </button>
      </div>

      {/* Links Footer */}
      <div className="flex flex-wrap items-center gap-4 border-t border-[#1A1916]/15 pt-3 font-mono text-xs text-[#57534A]">
        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 hover:text-[#D94826]"
        >
          GitHub <ExternalLink className="h-3 w-3" />
        </a>
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 hover:text-[#1E4ED8]"
        >
          LinkedIn <ExternalLink className="h-3 w-3" />
        </a>
        <a
          href={profile.links.leetcode}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 hover:text-[#D94826]"
        >
          LeetCode <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
