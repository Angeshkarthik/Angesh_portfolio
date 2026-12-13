import { CheckCircle2, Copy, Download, ExternalLink, Printer, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

interface RecruiterModalProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
}

export function RecruiterModal({
  open,
  onClose,
  onCopyEmail,
}: RecruiterModalProps) {
  if (!open) return null;

  const { profile, education, certifications, projects } = PORTFOLIO;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1916]/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="os-window-active relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-[#FBF8F3] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b-[1.5px] border-[#1A1916] pb-5">
          <div>
            <span className="inline-block rounded border border-[#1A1916] bg-[#D94826] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#FBF8F3]">
              30-Second Recruiter One-Pager
            </span>
            <h2 className="mt-2.5 text-2xl font-bold text-[#1A1916] sm:text-3xl">
              {profile.name}
            </h2>
            <p className="mt-1 font-mono text-xs text-[#57534A]">
              {profile.roleTitle} · {profile.location} · +91 {profile.phone}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border-[1.5px] border-[#1A1916] bg-[#F4EFE6] p-2 text-[#1A1916] hover:bg-[#EDE6D9] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Snapshot */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {profile.recruiterSnapshot.map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-[#1A1916]/25 bg-[#F4EFE6] p-3.5"
            >
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#857F74]">
                {item.label}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#1A1916]">
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Target Roles */}
        <div className="mt-5">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#57534A]">
            Target Placement Roles
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {profile.targetRoles.map((role) => (
              <span
                key={role}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#1E4ED8]/40 bg-[#1E4ED8]/10 px-2.5 py-1 font-mono text-xs font-medium text-[#1E4ED8]"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {role}
              </span>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-5">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#57534A]">
            Education
          </div>
          <div className="mt-2 space-y-2">
            {education.slice(0, 2).map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col justify-between rounded-lg border border-[#1A1916]/20 bg-[#F4EFE6] px-4 py-2.5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="text-sm font-semibold text-[#1A1916]">{edu.degree}</div>
                  <div className="text-xs text-[#57534A]">{edu.institution}</div>
                </div>
                <span className="mt-1 shrink-0 font-mono text-xs font-semibold text-[#D94826] sm:mt-0">
                  {edu.score} · {edu.period}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div className="mt-5">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#57534A]">
            Projects Summary
          </div>
          <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {projects.map((p) => (
              <div
                key={p.id}
                className="rounded-lg border border-[#1A1916]/20 bg-[#F4EFE6] p-3.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#1A1916]">
                    {p.title}
                  </span>
                  <span className="font-mono text-[10px] text-[#1E4ED8]">
                    {p.category}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#57534A]">{p.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-5">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#57534A]">
            Certifications
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {certifications.map((c) => (
              <span
                key={c.title}
                className="rounded border border-[#1A1916]/25 bg-[#F4EFE6] px-2.5 py-1 font-mono text-[11px] text-[#1A1916]"
              >
                {c.issuer} — {c.title}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-[1.5px] border-[#1A1916] pt-5">
          <div className="flex flex-wrap gap-2.5">
            <a
              href={profile.resumeUrl}
              download="Angesh_Karthik_S_Resume.pdf"
              className="os-pill-btn inline-flex items-center gap-2 rounded-lg bg-[#D94826] px-4 py-2 text-xs font-semibold text-[#FBF8F3]"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume PDF
            </a>
            <button
              type="button"
              onClick={onCopyEmail}
              className="os-pill-btn inline-flex items-center gap-2 rounded-lg bg-[#F4EFE6] px-4 py-2 text-xs font-semibold text-[#1A1916] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5 text-[#1E4ED8]" />
              Copy Email
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg border border-[#1A1916]/30 px-3.5 py-2 text-xs font-medium text-[#57534A] hover:text-[#1A1916] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print
            </button>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-[#1A1916]">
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
      </div>
    </div>
  );
}
