import { Check, Copy, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';

interface ContactAppProps {
  onCopyEmail: () => void;
  copied: boolean;
}

export function ContactApp({ onCopyEmail, copied }: ContactAppProps) {
  const { profile } = PORTFOLIO;

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[#1A1916]/25 bg-[#F4EFE6] p-5">
        <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D94826]">
          Direct Placement Contact
        </div>
        <h3 className="mt-1.5 text-2xl font-bold text-[#1A1916]">
          Let&apos;s connect for SDE, AI/ML &amp; Data Analytics roles.
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-[#3D3932]">
          Open to internships, technical interviews, and collaborative engineering projects.
        </p>

        <div className="mt-5 space-y-2.5 font-mono text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1A1916]/20 bg-[#FBF8F3] px-4 py-3">
            <span className="inline-flex items-center gap-2.5 text-[#1A1916]">
              <Mail className="h-4 w-4 shrink-0 text-[#D94826]" />
              <span className="break-all">{profile.email}</span>
            </span>
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#1A1916]/25 bg-[#EDE6D9] px-2.5 py-1 text-xs font-semibold text-[#1A1916] cursor-pointer"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#D94826]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <a
            href={`tel:${profile.phone}`}
            className="flex items-center gap-2.5 rounded-xl border border-[#1A1916]/20 bg-[#FBF8F3] px-4 py-3 text-[#1A1916] hover:border-[#1A1916]"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#1E4ED8]" />
            +91 {profile.phone}
          </a>

          <div className="flex items-center gap-2.5 rounded-xl border border-[#1A1916]/20 bg-[#FBF8F3] px-4 py-3 text-[#3D3932]">
            <MapPin className="h-4 w-4 shrink-0 text-[#D94826]" />
            {profile.location}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${profile.email}?subject=Placement%20Opportunity%20%E2%80%94%20${encodeURIComponent(
            profile.name
          )}`}
          className="os-pill-btn inline-flex items-center gap-2 rounded-lg bg-[#D94826] px-4 py-2.5 text-sm font-semibold text-[#FBF8F3]"
        >
          <Mail className="h-4 w-4" />
          Compose Email
        </a>

        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="os-pill-btn inline-flex items-center gap-1.5 rounded-lg bg-[#F4EFE6] px-4 py-2.5 text-sm font-semibold text-[#1A1916]"
        >
          LinkedIn <ExternalLink className="h-3.5 w-3.5 text-[#1E4ED8]" />
        </a>

        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          className="os-pill-btn inline-flex items-center gap-1.5 rounded-lg bg-[#F4EFE6] px-4 py-2.5 text-sm font-semibold text-[#1A1916]"
        >
          GitHub <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
