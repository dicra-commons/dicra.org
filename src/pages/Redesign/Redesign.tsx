import { useEffect, useState } from 'react';
import SEO from '@/components/layout/SEO';
import { PORTAL_LINKS } from '@/config/urls';
import './redesign.css';

/* data */

const STATS = [
  { value: '112,077', label: 'Sq. km of agricultural land covered' },
  { value: '500+', label: 'Citizens & scientists engaged' },
  { value: '100+', label: 'Open solutions in the global registry' },
  { value: '2023', label: 'Launched as a Digital Public Good' },
];

const FEATURES = [
  { title: 'Science-Backed Data', desc: 'AI and satellite-driven insights grounded in real-world evidence.', icon: 'satellite' },
  { title: 'Open & Transparent', desc: 'A digital public good, freely accessible to every stakeholder.', icon: 'open' },
  { title: 'Local to Global', desc: 'Connects on-the-ground field realities with national & global data.', icon: 'globe' },
  { title: 'Actionable Insights', desc: 'Turns complex data into clear, decision-ready intelligence.', icon: 'spark' },
  { title: 'Trusted Collaboration', desc: 'Powered by NABARD, UNDP and key institutional partners.', icon: 'shield' },
  { title: 'Scalable Impact', desc: 'Adaptable from a single village to national-scale programs.', icon: 'scale' },
];

const PORTALS = [
  { name: 'Geospatial Dashboard', desc: 'Explore, visualize and analyse climate, agriculture and rural development data on an interactive map.', img: '/images/dicra/dicra-ss/geospatial.webp', href: PORTAL_LINKS.geospatial, tag: 'Flagship' },
  { name: 'Climate Dashboard', desc: 'Unified climate analytics powered by open DiCRA datasets.', img: '/images/dicra/dicra-ss/climate.webp', href: PORTAL_LINKS.climateMap, tag: 'Climate' },
  { name: 'Crop Yield Estimation', desc: 'Predictive analytics for estimating crop yields across regions.', img: '/images/dicra/dicra-ss/yield.webp', href: PORTAL_LINKS.cropYield, tag: 'Agriculture' },
  { name: 'Weather', desc: 'Reliable, open-access meteorological and weather insights.', img: '/images/dicra/dicra-ss/weather.webp', href: PORTAL_LINKS.weather, tag: 'Weather' },
  { name: 'Livestock', desc: 'Map-based insights on climate and livestock systems.', img: '/images/dicra/dicra-ss/livstock.webp', href: PORTAL_LINKS.livestock, tag: 'Livestock' },
  // { name: 'PLP Insights', desc: "Insights on NABARD's Potential Linked Plans.", img: '/images/dicra/dicra-ss/plp.webp', href: PORTAL_LINKS.plp, tag: 'Planning' },
];

const RESEARCH = [
  { title: 'Visualizing stubble burning with NASA open data', desc: 'A man-made ground disaster and a remotely-sensed solution.', img: '/images/dicra/dicra-ss/geospatial.webp', href: '/stubble-burn' },
  { title: 'Crop prediction using deep learning', desc: 'A prototype from the Climate Data Hackathon, Indo Data Week 2022.', img: '/images/dicra/dicra-ss/yield.webp', href: '/crop-prediction' },
  { title: 'Groundwater detection using satellites', desc: 'A pilot across Telangana, Maharashtra and Karnataka.', img: '/images/dicra/dicra-ss/weather.webp', href: '/ground-water' },
];

const PARTNERS = [
  '/images/dicra/partners/icrisat.webp',
  '/images/dicra/partners/rockefeller.webp',
  '/images/dicra/partners/telangana.webp',
  '/images/dicra/partners/odisha-govt.webp',
  '/images/dicra/partners/jharkhand.webp',
  '/images/dicra/partners/uttarakhand.webp',
  '/images/dicra/partners/jads-new.webp',
  '/images/dicra/partners/ncdex.webp',
  '/images/dicra/partners/rich.webp',
  '/images/dicra/partners/tilburg.webp',
];

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Why DiCRA', href: '#why' },
  { label: 'Portals', href: '#portals' },
  { label: 'Research', href: '#research' },
];

/* icons */

function Icon({ name }: { name: string }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const paths: Record<string, React.ReactNode> = {
    satellite: <><path d="m4 13 6-6m4 4 6-6" /><rect x="2" y="11" width="6" height="6" rx="1" transform="rotate(45 5 14)" /><path d="M13 17a4 4 0 0 0 4 4m-7 1a8 8 0 0 0 8-8" /></>,
    open: <><path d="M12 3v6m0 0 3-3m-3 3L9 6" /><path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
    spark: <><path d="M12 3v3m0 12v3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M3 12h3m12 0h3M5.6 18.4l2.1-2.1m8.6-8.6 2.1-2.1" /><circle cx="12" cy="12" r="3" /></>,
    shield: <><path d="M12 3 5 6v5c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>,
    scale: <><path d="M12 3v18M5 8h14M7 8l-3 6a3 3 0 0 0 6 0L7 8Zm10 0-3 6a3 3 0 0 0 6 0l-3-6Z" /></>,
  };
  return <svg {...common} aria-hidden="true">{paths[name]}</svg>;
}

function Leaf() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 19c0-7 5-13 14-13 0 9-6 14-13 14-0.5 0-1 0-1-1Z" fill="#3f5f3f" />
      <path d="M7 17C10 12 13 9.5 17 8" stroke="#c2410c" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/* page */

export default function Redesign() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="dicra-v2 min-h-screen bg-[var(--bg)]">
      <SEO
        title="DiCRA Platform v2 Preview"
        description="Preview the redesigned DiCRA landing page, featuring new bento grids, initiative panels, and verified digital public goods."
        path="/v2"
        noindex={true}
      />

      {/* Nav */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'border-b border-[var(--line)] bg-[#fafafa]/90 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2">
            <Leaf />
            <span className={`text-lg font-bold tracking-tight ${scrolled ? 'text-[var(--ink)]' : 'text-white'}`}>
              DiCRA
            </span>
            <span className="rounded bg-[#c2410c]/12 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
              v2
            </span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`text-sm font-medium transition-colors hover:text-[var(--accent)] ${
                  scrolled ? 'text-[var(--ink-soft)]' : 'text-white/80'
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={PORTAL_LINKS.geospatial}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#c2410c]/25 transition-all hover:bg-[var(--accent-deep)] hover:shadow-md"
          >
            Open Portal
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-[92vh] items-center overflow-hidden">
        <img
          src="/images/dicra/Background.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#14181a]/92 via-[#1a1512]/82 to-[#3f5f3f]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(244,162,97,0.22),transparent_55%)]" />

        <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 pt-28 pb-16 sm:px-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-[#f4a261] backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f4a261]" />
              A Digital Public Good · NABARD × UNDP
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Open data for
              <span className="bg-gradient-to-r from-[#f4a261] to-[#d9a441] bg-clip-text text-transparent">
                {' '}climate-resilient{' '}
              </span>
              agriculture
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#cbc6ba]">
              DiCRA turns complex climate, agriculture and rural-development data into clear,
              open geospatial insight, empowering farmers, policymakers and institutions to
              act faster and more sustainably.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PORTAL_LINKS.geospatial}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#c2410c]/30 transition-all hover:bg-[#d9480f]"
              >
                Explore the data
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="transition-transform group-hover:translate-x-0.5"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
              </a>
              <a
                href="#portals"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                View the portals
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/15 bg-white/5 p-2 shadow-2xl backdrop-blur">
              <img
                src="/images/dicra/dicra-ss/geospatial.webp"
                alt="DiCRA geospatial dashboard"
                width={640}
                height={420}
                className="rounded-xl"
              />
              <div className="absolute -bottom-4 -left-4 rounded-xl border border-white/15 bg-[#14181a]/92 px-4 py-3 shadow-xl backdrop-blur">
                <div className="text-2xl font-bold text-[#f4a261]">112,077</div>
                <div className="text-[11px] text-[#cbc6ba]">sq. km mapped</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner strip */}
      <section className="border-y border-[var(--line)] bg-[var(--bg-deep)] py-8">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
          Trusted by leading institutions & governments
        </p>
        <div className="dicra-v2-marquee relative overflow-hidden">
          <div className="dicra-v2-marquee-track gap-14 pr-14">
            {[...PARTNERS, ...PARTNERS].map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                className="h-9 w-auto opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-2xl border border-[var(--line)] bg-white p-6 text-center shadow-sm">
              <div className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">{s.value}</div>
              <div className="mt-2 text-sm text-[var(--muted)]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About / mission */}
      <section id="about" className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">The mission</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              Closing the climate data gap in agriculture
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[var(--ink-soft)]">
              Launched in 2023, DiCRA is a collaborative digital public good that mainstreams
              data-driven decision-making for climate adaptation, providing open access to
              curated geospatial datasets validated through public sources.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3f5f3f] to-[#2a3f2a] p-8 sm:p-10">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#a8c686]/20 blur-2xl" />
              <div className="text-6xl font-bold text-[#e8e3d8] sm:text-7xl">25%</div>
              <p className="mt-3 max-w-md text-lg text-[#d7ddcf]">
                Climate change can cause up to a 25% loss in income for smallholder farmers in
                India, yet many decision-makers lack the data to understand and respond to it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why DiCRA */}
      <section id="why" className="bg-[var(--bg-deep)] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">Why DiCRA</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              Built for evidence, openness and impact
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-[var(--line)] bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-[#f4a261] hover:shadow-lg hover:shadow-[#c2410c]/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c2410c]/10 text-[var(--accent)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-white">
                  <Icon name={f.icon} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[var(--ink)]">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portals */}
      <section id="portals" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">Platforms</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              One ecosystem, many open tools
            </h2>
          </div>
          <p className="text-sm text-[var(--muted)]">Real-world applications driving climate-smart solutions.</p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PORTALS.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-soft)] backdrop-blur">
                  {p.tag}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-[var(--ink)]">{p.name}</h3>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--line)] transition-all group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"><path d="M7 17 17 7M7 7h10v10" /></svg>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{p.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Research */}
      <section id="research" className="bg-[var(--ink)] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-widest text-[#f4a261]">Knowledge hub</span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Turning data into decisions
              </h2>
            </div>
            <a href="/blog" className="text-sm font-semibold text-[#f4a261] hover:text-[#f7b884]">
              View all research →
            </a>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {RESEARCH.map((r) => (
              <a
                key={r.title}
                href={r.href}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all hover:border-[#f4a261]/40 hover:bg-white/[0.06]"
              >
                <img src={r.img} alt="" loading="lazy" className="h-44 w-full object-cover opacity-90 transition group-hover:opacity-100" />
                <div className="p-6">
                  <h3 className="text-base font-semibold leading-snug text-[#f3efe6]">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9a958b]">{r.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#c2410c] via-[#a8380a] to-[#7c2d12] px-8 py-16 text-center sm:px-16">
          <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-[#f4a261]/25 blur-3xl" />
          <div className="absolute -bottom-12 -right-10 h-56 w-56 rounded-full bg-[#b8893a]/25 blur-3xl" />
          <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Build on open climate data
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-[#f6e7dd]">
            Access curated, open geospatial datasets and analytics for a more inclusive,
            sustainable and climate-resilient future.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            <a href={PORTAL_LINKS.geospatial} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-[var(--accent-deep)] shadow-lg transition hover:bg-[#fff4ee]">
              Launch the portal
            </a>
            <a href="/data-catalogue" className="rounded-full border border-white/40 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Browse the data catalogue
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--line)] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2">
                <Leaf />
                <span className="text-lg font-bold text-[var(--ink)]">DiCRA</span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
                Data in Climate Resilient Agriculture, a digital public good providing
                open-access geospatial datasets and analytics for climate-resilient
                agriculture across India.
              </p>
            </div>
            <div className="md:col-span-3">
              <h4 className="text-sm font-semibold text-[var(--ink)]">Platforms</h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--muted)]">
                <li><a href={PORTAL_LINKS.geospatial} className="hover:text-[var(--accent)]">Geospatial Dashboard</a></li>
                <li><a href={PORTAL_LINKS.climateMap} className="hover:text-[var(--accent)]">Climate Dashboard</a></li>
                <li><a href={PORTAL_LINKS.weather} className="hover:text-[var(--accent)]">Weather</a></li>
                <li><a href="/data-catalogue" className="hover:text-[var(--accent)]">Data Catalogue</a></li>
              </ul>
            </div>
            <div className="md:col-span-4">
              <h4 className="text-sm font-semibold text-[var(--ink)]">Partners</h4>
              <p className="mt-4 text-sm text-[var(--muted)]">
                Powered by NABARD &amp; UNDP, in collaboration with ICRISAT, the Rockefeller
                Foundation and state governments across India.
              </p>
              <a href="/" className="mt-5 inline-block text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-deep)]">
                ← Back to current site
              </a>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)] sm:flex-row">
            <span>© {new Date().getFullYear()} DiCRA. A digital public good.</span>
            <span>Redesign preview · /v2</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
