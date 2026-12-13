import { useState } from 'react';
import { Check, Code2, Copy, LayoutGrid } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';

const SKILLS_JSON = {
  programmingLanguages: ['C', 'Java', 'Python', 'SQL'],
  dataStructuresAndAlgorithms: {
    topics: ['Arrays', 'Strings', 'Recursion', 'Basic Trees'],
    leetcodeSolved: '200+',
  },
  webAndAppDevelopment: [
    'React',
    'Vite',
    'Node.js',
    'Express.js',
    'Flask',
    'FastAPI',
    'Electron',
    'Streamlit',
  ],
  aiAndIntelligentSystems: [
    'AI/ML Fundamentals',
    'scikit-learn',
    'Gradient Boosting',
    'SHAP',
    'LLM API Integration',
    'OpenCV',
  ],
  dataAnalysisAndVisualization: ['Pandas', 'Plotly', 'Recharts', 'CSV Data Handling'],
  databasesAndTools: ['MySQL', 'SQLite', 'MongoDB', 'Git', 'GitHub'],
};

export function SkillsApp() {
  const [mode, setMode] = useState<'visual' | 'json'>('visual');
  const [copiedJson, setCopiedJson] = useState(false);

  const rawJson = JSON.stringify(SKILLS_JSON, null, 2);

  const handleCopyJson = () => {
    navigator.clipboard?.writeText(rawJson);
    setCopiedJson(true);
    window.setTimeout(() => setCopiedJson(false), 1800);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1A1916]/15 pb-4">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[#5C564D]">
            Technical Capabilities
          </div>
          <h3 className="mt-0.5 text-xl font-bold text-[#1A1916]">
            Stack &amp; Engineering Matrix
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-[#1A1916] bg-[#EDE6D9] p-0.5">
            <button
              type="button"
              onClick={() => setMode('visual')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                mode === 'visual'
                  ? 'bg-[#1A1916] text-[#FBF8F3]'
                  : 'text-[#3D3932] hover:text-[#1A1916]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Visual
            </button>
            <button
              type="button"
              onClick={() => setMode('json')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                mode === 'json'
                  ? 'bg-[#1A1916] text-[#FBF8F3]'
                  : 'text-[#3D3932] hover:text-[#1A1916]'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              JSON
            </button>
          </div>

          {mode === 'json' && (
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A1916] bg-[#F4EFE6] px-3 py-1.5 font-mono text-xs font-semibold text-[#1A1916] cursor-pointer"
            >
              {copiedJson ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#D94826]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {mode === 'visual' ? (
        <div className="space-y-4">
          {PORTFOLIO.skillDomains.map((domain) => (
            <div
              key={domain.id}
              className="rounded-xl border border-[#1A1916]/25 bg-[#F4EFE6] p-5"
            >
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D94826]">
                {domain.code} · {domain.label}
              </span>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#3D3932]">
                {domain.headline}
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {domain.groups.map((g) => (
                  <div
                    key={g.name}
                    className="rounded-xl border border-[#1A1916]/15 bg-[#FBF8F3] p-4"
                  >
                    <div className="font-mono text-xs font-semibold uppercase tracking-wide text-[#5C564D]">
                      {g.name}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {g.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-[#1A1916]/20 bg-[#EDE6D9]/80 px-2.5 py-1 font-mono text-xs font-medium text-[#1A1916]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <pre className="overflow-x-auto rounded-xl border-[1.5px] border-[#1A1916] bg-[#1A1916] p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-[#FBF8F3]">
          <code>{rawJson}</code>
        </pre>
      )}
    </div>
  );
}
