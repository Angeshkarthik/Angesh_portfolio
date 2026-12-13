import { Award, Code2, ExternalLink, GraduationCap } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';

export function CredentialsApp() {
  const { education, certifications, profile } = PORTFOLIO;

  return (
    <div className="space-y-7">
      {/* Education Track */}
      <div>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#D94826]">
          <GraduationCap className="h-4 w-4" />
          Education Timeline
        </div>
        <div className="mt-3.5 space-y-3">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="rounded-xl border border-[#1A1916]/25 bg-[#F4EFE6] p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded border border-[#1E4ED8]/40 bg-[#1E4ED8]/10 px-2.5 py-0.5 font-mono text-xs font-semibold uppercase text-[#1E4ED8]">
                  {edu.level}
                </span>
                <span className="font-mono text-xs font-medium text-[#3D3932]">
                  {edu.period}
                </span>
              </div>
              <h3 className="mt-2.5 text-lg font-bold text-[#1A1916]">{edu.degree}</h3>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm text-[#3D3932]">{edu.institution}</span>
                <span className="rounded-md bg-[#1A1916] px-3 py-1 font-mono text-xs font-semibold text-[#FBF8F3]">
                  {edu.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#1E4ED8]">
          <Award className="h-4 w-4" />
          Industry Certifications ({certifications.length})
        </div>
        <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="rounded-xl border border-[#1A1916]/25 bg-[#F4EFE6] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase text-[#D94826]">
                  {cert.issuer}
                </span>
                <span className="rounded bg-[#EDE6D9] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#3D3932]">
                  {cert.focus}
                </span>
              </div>
              <div className="mt-2 text-[15px] font-semibold leading-snug text-[#1A1916]">
                {cert.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LeetCode Card */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border-[1.5px] border-[#1A1916] bg-[#EDE6D9] p-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 font-mono text-sm font-bold text-[#1A1916]">
            <Code2 className="h-4 w-4 text-[#D94826]" />
            200+ LeetCode Problems Solved
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#3D3932]">
            Arrays, Strings, Recursion &amp; Basic Trees in Python, Java &amp; C.
          </p>
        </div>
        <a
          href={profile.links.leetcode}
          target="_blank"
          rel="noreferrer"
          className="os-pill-btn inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#FBF8F3] px-4 py-2 font-mono text-xs font-semibold text-[#1A1916]"
        >
          <span>LeetCode Profile</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
