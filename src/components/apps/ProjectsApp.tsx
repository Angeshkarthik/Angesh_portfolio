import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Folder,
  FolderOpen,
  GitBranch,
  Play,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO, ProjectItem } from '../../data/portfolio';

function ProjectInteractivePreview({ project }: { project: ProjectItem }) {
  const [codenRan, setCodenRan] = useState(false);

  if (project.id === 'churnsight') {
    const drivers = [
      { feature: 'Contract: Month-to-Month', impact: 82, dir: 'Risk +' },
      { feature: 'Tenure < 6 Months', impact: 64, dir: 'Risk +' },
      { feature: 'Tech Support: Enrolled', impact: 48, dir: 'Risk -' },
    ];
    return (
      <div className="rounded-xl border border-[#1A1916]/25 bg-[#F4EFE6] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#3D3932]">
          <span className="font-semibold">UI Concept // SHAP Feature Attribution</span>
          <span className="rounded bg-[#1E4ED8]/10 px-2 py-0.5 font-semibold text-[#1E4ED8]">
            Gradient Boosting
          </span>
        </div>
        <div className="mt-3.5 space-y-2.5">
          {drivers.map((d) => (
            <div key={d.feature}>
              <div className="flex justify-between text-xs font-medium text-[#1A1916]">
                <span>{d.feature}</span>
                <span
                  className={`font-mono font-semibold ${
                    d.dir.includes('+') ? 'text-[#D94826]' : 'text-[#1E4ED8]'
                  }`}
                >
                  {d.dir}
                </span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EDE6D9]">
                <div
                  style={{ width: `${d.impact}%` }}
                  className={`h-full rounded-full ${
                    d.dir.includes('+') ? 'bg-[#D94826]' : 'bg-[#1E4ED8]'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'coden') {
    return (
      <div className="rounded-xl border border-[#1A1916] bg-[#1A1916] p-4 text-[#FBF8F3]">
        <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
          <div className="flex items-center gap-2 font-mono text-xs text-[#EDE6D9]">
            <Terminal className="h-3.5 w-3.5 text-[#D94826]" />
            <span>main.py · Offline Local Runner</span>
          </div>
          <button
            type="button"
            onClick={() => setCodenRan((r) => !r)}
            className="inline-flex items-center gap-1.5 rounded bg-[#D94826] px-2.5 py-1 font-mono text-xs font-semibold text-[#FBF8F3] cursor-pointer"
          >
            <Play className="h-3 w-3" />
            {codenRan ? 'Reset' : 'Run Local'}
          </button>
        </div>
        <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-[#EDE6D9]">
{`def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target: return mid
        lo, hi = (mid + 1, hi) if nums[mid] < target else (lo, mid - 1)
    return -1`}
        </pre>
        {codenRan && (
          <div className="mt-3 rounded border border-white/15 bg-black/40 px-3 py-2 font-mono text-xs text-[#D94826]">
            &gt; Executed locally (offline mode) · Output: index = 3
          </div>
        )}
      </div>
    );
  }

  if (project.id === 'ai-stock-assistant') {
    return (
      <div className="rounded-xl border border-[#1A1916]/25 bg-[#F4EFE6] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#3D3932]">
          <span className="font-semibold">UI Concept // RSI + EMA + LLM View</span>
          <span className="rounded bg-[#D94826]/10 px-2 py-0.5 font-semibold text-[#D94826]">
            Plotly · yfinance
          </span>
        </div>
        <svg viewBox="0 0 320 68" className="mt-3 h-20 w-full">
          <polyline
            fill="none"
            stroke="#1E4ED8"
            strokeWidth="2.5"
            points="6,52 46,44 88,48 128,30 168,36 212,18 256,24 312,10"
          />
          <polyline
            fill="none"
            stroke="#D94826"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            points="6,56 70,48 140,39 220,28 312,18"
          />
        </svg>
        <div className="mt-2 rounded-lg border border-[#1A1916]/15 bg-[#FBF8F3] px-3.5 py-2.5 text-sm text-[#3D3932]">
          <span className="font-semibold text-[#1A1916]">LLM Summary:</span> Price
          holding above EMA trendline with balanced RSI momentum.
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#1A1916]/25 bg-[#F4EFE6] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#3D3932]">
        <span className="font-semibold">UI Concept // Recharts Readiness View</span>
        <span className="rounded bg-[#1E4ED8]/10 px-2 py-0.5 font-semibold text-[#1E4ED8]">
          React + Vite
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {[
          { label: 'DSA', pct: 80, color: 'bg-[#D94826]' },
          { label: 'Projects', pct: 90, color: 'bg-[#1E4ED8]' },
          { label: 'Core CS', pct: 75, color: 'bg-[#1A1916]' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-[#1A1916]/15 bg-[#FBF8F3] p-3"
          >
            <div className="font-mono text-xs font-medium text-[#3D3932]">
              {item.label}
            </div>
            <div className="mt-2 h-2.5 w-full rounded-full bg-[#EDE6D9]">
              <div
                style={{ width: `${item.pct}%` }}
                className={`h-full rounded-full ${item.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ProjectsAppProps {
  selectedProjectId?: string;
  onSelectProjectId?: (id: string) => void;
}

export function ProjectsApp({
  selectedProjectId,
  onSelectProjectId,
}: ProjectsAppProps) {
  const [internalId, setInternalId] = useState(PORTFOLIO.projects[0].id);
  const activeProjectId = selectedProjectId ?? internalId;
  const setActiveProjectId = onSelectProjectId ?? setInternalId;

  const current =
    PORTFOLIO.projects.find((p) => p.id === activeProjectId) ??
    PORTFOLIO.projects[0];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
      {/* Left Project List */}
      <aside className="space-y-2 md:col-span-4 md:border-r md:border-[#1A1916]/15 md:pr-5">
        <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#5C564D]">
          Projects ({PORTFOLIO.projects.length})
        </div>
        {PORTFOLIO.projects.map((p) => {
          const active = p.id === current.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveProjectId(p.id)}
              className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition cursor-pointer ${
                active
                  ? 'border-[#1A1916] bg-[#1A1916] text-[#FBF8F3]'
                  : 'border-transparent bg-[#F4EFE6] text-[#1A1916] hover:border-[#1A1916]/35'
              }`}
            >
              {active ? (
                <FolderOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#D94826]" />
              ) : (
                <Folder className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4ED8]" />
              )}
              <div className="min-w-0">
                <div className="truncate text-sm font-bold">{p.title}</div>
                <div
                  className={`truncate font-mono text-xs ${
                    active ? 'text-[#EDE6D9]' : 'text-[#5C564D]'
                  }`}
                >
                  {p.category}
                </div>
              </div>
            </button>
          );
        })}
      </aside>

      {/* Right Spacious Inspector */}
      <div className="min-w-0 space-y-5 md:col-span-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D94826]">
              {current.code} · {current.category}
            </span>
            <h3 className="mt-0.5 text-2xl font-bold text-[#1A1916]">
              {current.title}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-[#3D3932]">
              {current.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href={current.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="os-pill-btn inline-flex items-center gap-1.5 rounded-lg bg-[#F4EFE6] px-3.5 py-2 font-mono text-xs font-semibold text-[#1A1916]"
            >
              <GitBranch className="h-3.5 w-3.5 text-[#1E4ED8]" />
              <span>Source</span>
            </a>
            {current.liveUrl && (
              <a
                href={current.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="os-pill-btn inline-flex items-center gap-1.5 rounded-lg bg-[#D94826] px-3.5 py-2 font-mono text-xs font-semibold text-[#FBF8F3]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <p className="text-[15px] leading-[1.65] text-[#3D3932]">
          {current.summary}
        </p>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-3">
          {current.specs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-xl border border-[#1A1916]/20 bg-[#F4EFE6] px-3.5 py-2.5"
            >
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#5C564D]">
                {spec.label}
              </div>
              <div
                className={`mt-0.5 font-mono text-sm font-bold ${
                  spec.accent === 'cobalt' ? 'text-[#1E4ED8]' : 'text-[#D94826]'
                }`}
              >
                {spec.value}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Concept Preview */}
        <ProjectInteractivePreview project={current} />

        {/* Architecture Steps */}
        <div>
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5C564D]">
            Architecture &amp; Flow
          </div>
          <div className="mt-2.5 space-y-2">
            {current.architectureSteps.map((step, idx) => (
              <div
                key={step}
                className="flex items-start gap-3 rounded-xl border border-[#1A1916]/15 bg-[#F4EFE6]/80 px-4 py-2.5 text-sm leading-relaxed text-[#1A1916]"
              >
                <span className="font-mono font-bold text-[#D94826]">0{idx + 1}</span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Deliverables */}
        <ul className="space-y-2">
          {current.highlights.map((h) => (
            <li
              key={h}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3D3932]"
            >
              <Check className="mt-1 h-4 w-4 shrink-0 text-[#1E4ED8]" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Stack */}
        <div className="flex flex-wrap gap-2 pt-1">
          {current.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#1A1916]/20 bg-[#EDE6D9]/80 px-2.5 py-1 font-mono text-xs text-[#1A1916]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
