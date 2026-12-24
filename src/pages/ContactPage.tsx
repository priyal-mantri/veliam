import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Reveal } from '../components/animation/Reveal';

export function ContactPage() {
  useDocumentTitle('Contact — VELIAM');

  return (
    <div className="mx-auto max-w-5xl px-6 pb-20 pt-32 md:px-10 md:pt-44">
      <Reveal>
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">Correspondence</p>
        <h1 className="mt-4 font-display text-5xl font-light tracking-wide text-white sm:text-6xl">
          Contact Veliam
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#AAA6B0]">
          This first version of Veliam focuses on the frontend architecture, visual identity, and
          curriculum navigation. Direct message submission will be connected once backend services
          are integrated.
        </p>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Reveal className="veliam-glass p-8">
          <Mail className="h-5 w-5 text-[#C6B16F]" />
          <h2 className="mt-5 font-display text-2xl font-light text-white">Academic Inquiries</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#AAA6B0]">
            Curriculum structure, programme proposals, and scholarly collaborations.
          </p>
          <p className="mt-5 font-mono text-xs tracking-[0.14em] text-[#C6B16F]">
            placeholder — connect email endpoint in v2
          </p>
        </Reveal>

        <Reveal delay={0.08} className="veliam-glass p-8">
          <MapPin className="h-5 w-5 text-[#C6B16F]" />
          <h2 className="mt-5 font-display text-2xl font-light text-white">Repository</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#AAA6B0]">
            Follow ongoing development and design revisions for the Veliam platform.
          </p>
          <a
            href="https://github.com/priyal-mantri/veliam"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6B16F] transition-colors hover:text-white"
          >
            <span>github.com/priyal-mantri/veliam</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </div>

      <Reveal className="mt-12 border border-white/10 bg-white/[0.02] p-8">
        <p className="text-sm text-[#AAA6B0]">
          Looking for a specific course or discipline?{' '}
          <Link to="/programmes" className="text-[#C6B16F] underline-offset-4 hover:underline">
            Explore the Academic Directory
          </Link>
          .
        </p>
      </Reveal>
    </div>
  );
}
