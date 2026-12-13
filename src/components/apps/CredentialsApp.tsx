import { Award, Code2, ExternalLink, GraduationCap } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';

export function CredentialsApp() {
  const { education, certifications, profile } = PORTFOLIO;

  return (
    <div className="space-y-6">
      {/* Education Track */}
      <div>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#D94826]">
          <GraduationCap className="h-4 w-4" />
          Education Timeline
        </div>
        <div className="mt-3 space-y-2.5">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="rounded-xl border border-[#1A1916]/25 bg-[#F4EFE6] p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded border border-[#1E4ED8]/40 bg-[#1E4ED8]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#1E4ED8]">
                  {edu.level}
                </span>
                <span className="font-mono text-xs text-[#57534A]">{edu.period}</span>
              </div>
              <h3 className="mt-2 text-base font-bold text-[#1A1916]">{edu.degree}</h3>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-[#57534A]">{edu.institution}</span>
                <span className="rounded bg-[#1A1916] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#FBF8F3]">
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
          Industry Certifications (4)
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="rounded-xl border border-[#1A1916]/25 bg-[#F4EFE6] p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase text-[#D94826]">
                  {cert.issuer}
                </span>
                <span className="rounded bg-[#EDE6D9] px-2 py-0.5 font-mono text-[10px] text-[#57534A]">
                  {cert.focus}
                </span>
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#1A1916]">
                {cert.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LeetCode Card */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border-[1.5px] border-[#1A1916] bg-[#EDE6D9] p-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#1A1916]">
            <Code2 className="h-4 w-4 text-[#D94826]" />
            200+ LeetCode Problems Solved
          </div>
          <p className="mt-1 text-xs text-[#57534A]">
            Arrays, Strings, Recursion &amp; Basic Trees in Python, Java &amp; C.
          </p>
        </div>
        <a
          href={profile.links.leetcode}
          target="_blank"
          rel="noreferrer"
          className="os-pill-btn inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#FBF8F3] px-3 py-1.5 font-mono text-xs font-semibold text-[#1A1916]"
        >
          <span>LeetCode Profile</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
