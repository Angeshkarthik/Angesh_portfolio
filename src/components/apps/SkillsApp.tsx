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
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1A1916]/15 pb-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#857F74]">
            Technical Capabilities
          </div>
          <h3 className="text-lg font-bold text-[#1A1916]">
            Stack &amp; Engineering Matrix
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex rounded-lg border border-[#1A1916] bg-[#EDE6D9] p-0.5">
            <button
              type="button"
              onClick={() => setMode('visual')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold cursor-pointer ${
                mode === 'visual'
                  ? 'bg-[#1A1916] text-[#FBF8F3]'
                  : 'text-[#57534A] hover:text-[#1A1916]'
              }`}
            >
              <LayoutGrid className="h-3 w-3" />
              Visual
            </button>
            <button
              type="button"
              onClick={() => setMode('json')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold cursor-pointer ${
                mode === 'json'
                  ? 'bg-[#1A1916] text-[#FBF8F3]'
                  : 'text-[#57534A] hover:text-[#1A1916]'
              }`}
            >
              <Code2 className="h-3 w-3" />
              JSON
            </button>
          </div>

          {mode === 'json' && (
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex items-center gap-1 rounded-lg border border-[#1A1916] bg-[#F4EFE6] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#1A1916] cursor-pointer"
            >
              {copiedJson ? (
                <>
                  <Check className="h-3 w-3 text-[#D94826]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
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
              className="rounded-xl border border-[#1A1916]/25 bg-[#F4EFE6] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#D94826]">
                  {domain.code} · {domain.label}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#57534A]">{domain.headline}</p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {domain.groups.map((g) => (
                  <div
                    key={g.name}
                    className="rounded-lg border border-[#1A1916]/15 bg-[#FBF8F3] p-3"
                  >
                    <div className="font-mono text-[10px] font-semibold uppercase text-[#857F74]">
                      {g.name}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {g.items.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-[#1A1916]/20 bg-[#EDE6D9]/70 px-2 py-0.5 font-mono text-[11px] text-[#1A1916]"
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
        <pre className="overflow-x-auto rounded-xl border-[1.5px] border-[#1A1916] bg-[#1A1916] p-4 font-mono text-xs leading-relaxed text-[#FBF8F3]">
          <code>{rawJson}</code>
        </pre>
      )}
    </div>
  );
}
