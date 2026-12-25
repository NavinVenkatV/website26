import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import { Link } from "../../i18n/routing";
import {
  currentCourseClass,
  education,
  experience,
  learning,
  pick,
  profile,
  projects,
  skillGroups,
} from "../data/site";
import { Reveal } from "../component/reveal";
import { Name3D } from "../component/name-3d";
import { HeroStage } from "../component/hero-stage";
import { DateStamp } from "../component/date-stamp";
import { Tilt } from "../component/tilt";
import { ProjectCard } from "../component/project-card";
import { ProjectVisual } from "../component/project-visual";

function SectionHead({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <Reveal className="mb-16 border-t border-line pt-6">
      <div className="flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-mute">
        <span>{label}</span>
        <span>({index})</span>
      </div>
      <h2 className="mt-8 font-serif text-[14vw] uppercase leading-[0.88] [overflow-wrap:anywhere] sm:text-8xl lg:text-9xl">
        {title}
      </h2>
    </Reveal>
  );
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations();
  const latest = projects.find((p) => p.latest) ?? projects[0];
  const rest = projects.filter((p) => p !== latest);
  const allSkills = skillGroups.flatMap((g) => g.items);
  const headlineWords = ["AI Agents", "Full-Stack", "RAG", "MCP", "Open to internships", "Paris"];

  return (
    <main id="top" className="relative">
      {/* ============================ HERO ============================ */}
      <HeroStage>
        <div className="relative flex h-full flex-col px-5 pb-10 pt-24 sm:px-8 sm:pt-28">
        {/* Neon glow (plain CSS gradients: no WebGL, nothing animating, cheap on phones) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -right-[20%] top-[8%] aspect-square w-[85vw] max-w-[760px] rounded-full sm:-right-[6%]"
            style={{
              background:
                "radial-gradient(closest-side, rgb(255 42 79 / 0.40), rgb(255 43 214 / 0.16) 45%, rgb(122 44 255 / 0.08) 72%, transparent 100%)",
            }}
          />
          <div
            className="absolute right-[8%] top-[22%] aspect-square w-[46vw] max-w-[420px] rounded-full border border-ember/40 sm:right-[14%]"
            style={{ transform: "rotateX(70deg) rotateZ(-18deg)" }}
          />
        </div>
        {/* Light rain + VHS date stamp */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="rain" />
        </div>
        <div className="date-stamp pointer-events-none absolute bottom-6 right-6 text-right font-mono text-lg sm:bottom-8 sm:right-10 sm:text-xl">
          <p className="text-sm">PLAY ▶</p>
          <DateStamp />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink"
        />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col">
          <Reveal y={10} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.25em] text-mute">
            <span>{t("Hero.eyebrow")}</span>
            <span>{pick(profile.role, locale)}</span>
            <span>{profile.location}</span>
          </Reveal>

          <div className="flex flex-1 items-center py-10">
            <Name3D first={profile.firstName} last={profile.lastName} still />
          </div>

          <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-[1.3fr_1fr] md:items-end">
            <Reveal delay={0.15}>
              <p className="max-w-xl text-xl leading-snug text-paper/90 sm:text-2xl">{pick(profile.headline, locale)}</p>
            </Reveal>
            <Reveal delay={0.25} className="flex flex-col gap-5 md:items-end">
              <span className="inline-flex items-center gap-3 rounded-full border border-line-2 bg-ink/60 px-4 py-2 text-sm text-paper/90">
                <span className="pulse-dot relative h-2 w-2 rounded-full bg-ember" />
                {pick(profile.status, locale)}
              </span>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.03]"
                >
                  {t("Hero.seeWork")}
                  <FiArrowUpRight className="transition-transform group-hover:rotate-45" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-line-2 px-6 py-3 text-sm transition-colors hover:bg-paper hover:text-ink"
                >
                  {t("Hero.contact")}
                </a>
              </div>
            </Reveal>
          </div>

          <div className="mt-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-dim">
            <FiArrowDownRight className="animate-bounce" />
            {t("Hero.scroll")}
          </div>
        </div>
        </div>
      </HeroStage>

      {/* ========================== MARQUEE ========================== */}
      <div className="relative overflow-hidden border-y border-line py-8">
        <div className="marquee overflow-hidden">
          <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap font-serif text-6xl uppercase sm:text-9xl">
            {[...headlineWords, ...headlineWords].map((s, i) => (
              <span key={i} className="flex items-center gap-10">
                <span className={i % 2 ? "text-outline" : ""}>{s}</span>
                <span className="text-3xl text-mute sm:text-4xl">✦</span>
              </span>
            ))}
          </div>
        </div>
        <div className="marquee mt-6 overflow-hidden">
          <div className="marquee-track marquee-reverse flex w-max gap-10 whitespace-nowrap font-mono text-sm uppercase tracking-[0.25em] text-mute">
            {[...allSkills, ...allSkills].map((s, i) => (
              <span key={i} className="flex items-center gap-10">
                {s}
                <span className="text-dim">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ============================ ABOUT (paper) ============================ */}
      <section id="about" className="theme-light scroll-mt-16 px-5 py-28 sm:px-8 sm:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-baseline justify-between border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-mute">
            <span>{t("About.label")}</span>
            <span>(00)</span>
          </div>
          <Reveal>
            <p className="mt-10 max-w-6xl font-serif text-4xl uppercase leading-[0.98] tracking-[0.01em] sm:text-6xl lg:text-7xl">
              {pick(profile.about, locale)[0]}
            </p>
          </Reveal>
          <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <Reveal className="space-y-6 text-lg leading-relaxed text-mute">
              {pick(profile.about, locale)
                .slice(1)
                .map((para) => (
                  <p key={para}>{para}</p>
                ))}
            </Reveal>
            <Reveal delay={0.1}>
              <dl className="grid border-t border-line sm:grid-cols-2">
                {profile.facts.map((f) => (
                  <div key={f.k.en} className="border-b border-line py-5 sm:odd:pr-6">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">{pick(f.k, locale)}</dt>
                    <dd className="mt-2 text-lg">{pick(f.v, locale)}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-8 flex flex-wrap gap-2">
                {allSkills.map((skill) => (
                  <li key={skill} className="rounded-full border border-line-2 px-3 py-1 font-mono text-xs">
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* ======================= LATEST PROJECT ======================= */}
        <section id="work" className="scroll-mt-24 pt-32">
          <SectionHead index="01" label={t("Latest.label")} title={latest.name} />
          <Reveal>
            <Link
              href={`/projects/${latest.slug}`}
              className="group grid gap-10 rounded-3xl border border-line bg-ink-2/50 p-5 transition-colors hover:border-line-2 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14"
            >
              <div className="flex flex-col justify-between gap-10">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-ember/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ember">
                    <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                    {t("Projects.latest")} · {pick(latest.category, locale)}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl leading-snug sm:text-3xl">
                    {pick(latest.tagline, locale)}
                  </h3>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-mute">{pick(latest.summary, locale)}</p>
                </div>
                <div>
                  <dl className="grid grid-cols-3 gap-4 border-t border-line pt-6">
                    {latest.metrics.map((m) => (
                      <div key={m.value}>
                        <dt className="font-serif text-2xl">{m.value}</dt>
                        <dd className="mt-1 text-xs leading-snug text-mute">{pick(m.label, locale)}</dd>
                      </div>
                    ))}
                  </dl>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
                    {t("Latest.cta")}
                    <FiArrowUpRight className="transition-transform group-hover:rotate-45" />
                  </span>
                </div>
              </div>
              <Tilt className="min-h-[320px]" max={6}>
                <div className="h-[320px] sm:h-[420px]">
                  <ProjectVisual project={latest} />
                </div>
              </Tilt>
            </Link>
          </Reveal>
        </section>

        {/* ======================== SELECTED WORK ======================= */}
        <section className="pt-24">
          <SectionHead index="02" label={t("Work.label")} title={t("Work.title")} />
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.1} className={i % 2 === 1 ? "md:mt-24" : ""}>
                <Tilt>
                  <ProjectCard project={p} index={i + 1} />
                </Tilt>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-20 flex justify-center">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 rounded-full border border-line-2 px-7 py-4 text-sm transition-colors hover:bg-paper hover:text-ink"
            >
              {t("Work.all")}
              <span className="font-mono text-xs text-dim group-hover:text-ink/60">({projects.length})</span>
              <FiArrowUpRight className="transition-transform group-hover:rotate-45" />
            </Link>
          </Reveal>
        </section>

        {/* ========================= EXPERIENCE ========================= */}
        <section id="experience" className="scroll-mt-24 pt-24">
          <SectionHead index="03" label={t("Experience.label")} title={t("Experience.title")} />
          {experience.map((job) => (
            <Reveal key={job.company} className="grid gap-8 lg:grid-cols-[180px_1fr] lg:gap-10">
              <p className="font-mono text-xs uppercase tracking-wider text-mute">{pick(job.period, locale)}</p>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl sm:text-3xl">
                    <a
                      href={job.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-baseline gap-2 hover:text-ember"
                    >
                      {job.company}
                      <FiArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
                    </a>
                  </h3>
                  <p className="text-mute">{pick(job.role, locale)}</p>
                </div>
                <ul className="mt-8 divide-y divide-line border-y border-line">
                  {pick(job.points, locale).map((pt, i) => (
                    <li key={i} className="grid grid-cols-[40px_1fr] gap-2 py-4 text-base leading-relaxed text-paper/85">
                      <span className="pt-1 font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-mute">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </section>

        {/* ========================== EDUCATION ========================= */}
        <section className="pt-24">
          <SectionHead index="04" label={t("Education.label")} title={t("Education.title")} />
          {education.map((e) => (
            <Reveal
              key={e.school}
              className="flex flex-col gap-6 rounded-3xl border border-line bg-ink-2/50 p-6 sm:flex-row sm:items-center sm:p-8"
            >
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-paper p-2">
                <Image src={e.logo} alt={e.school} fill sizes="96px" className="object-contain p-2" />
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-2xl">{pick(e.degree, locale)}</h3>
                <p className="mt-1 text-mute">
                  {e.school} · {e.schoolLong}
                </p>
              </div>
              <div className="font-mono text-xs uppercase tracking-wider text-mute sm:text-right">
                <p className="text-paper">{e.period}</p>
                <p className="mt-1">{e.place}</p>
              </div>
            </Reveal>
          ))}
        </section>

        {/* =========================== READINGS ========================= */}
        <section id="readings" className="scroll-mt-24 pt-32">
          <SectionHead index="05" label={t("Readings.label")} title={t("Readings.title")} />
          <Reveal className="grid gap-10 rounded-3xl border border-line bg-ink-2/50 p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <div className="flex flex-col justify-between gap-10">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-ember/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ember">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                  {t("Readings.now")} · {learning.school} {learning.code}
                </span>
                <h3 className="mt-4 font-serif text-2xl leading-snug sm:text-3xl">{learning.name}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-mute">{pick(learning.about, locale)}</p>
              </div>
              <div>
                <div className="flex items-baseline justify-between font-mono text-xs uppercase tracking-wider text-mute">
                  <span>{t("Readings.class", { n: learning.currentClass, total: learning.totalClasses })}</span>
                  <span>{learning.term}</span>
                </div>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-ember"
                    style={{ width: `${(learning.currentClass / learning.totalClasses) * 100}%` }}
                  />
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/learning"
                    className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.03]"
                  >
                    {t("Readings.cta")}
                    <FiArrowUpRight className="transition-transform group-hover:rotate-45" />
                  </Link>
                  <a
                    href={learning.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line-2 px-6 py-3 text-sm transition-colors hover:border-paper/40"
                  >
                    {t("Readings.course")}
                  </a>
                </div>
              </div>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">
                <span className="text-ember">{String(currentCourseClass().n).padStart(2, "0")}</span> · {currentCourseClass().title}
              </p>
              <p className="mt-2 text-sm text-mute">{t("Readings.readings")}</p>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {currentCourseClass().readings.map((r) => (
                  <li key={r.href}>
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-6 py-5"
                    >
                      <span>
                        <span className="block text-base leading-snug transition-colors group-hover:text-ember">{r.title}</span>
                        <span className="mt-1 block font-mono text-[11px] uppercase tracking-wider text-dim">{r.source}</span>
                      </span>
                      <FiArrowUpRight className="mt-1 shrink-0 text-mute transition-transform group-hover:rotate-45 group-hover:text-ember" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        {/* ============================ MUSIC =========================== */}
        <section className="pt-32">
          <SectionHead index="06" label={t("Music.label")} title={t("Music.title")} />
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <p className="max-w-md text-base leading-relaxed text-mute sm:text-lg">{t("Music.body")}</p>
              <p className="mt-6 font-mono text-xs uppercase tracking-wider text-dim">
                AI/ML · Full Stack · Music
              </p>
            </div>
            <iframe
              title="Spotify"
              src="https://open.spotify.com/embed/track/4rPkN1FMzQyFNP9cLUGIIB?utm_source=generator&theme=0"
              width="100%"
              height="352"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-2xl border-0"
            />
          </Reveal>
        </section>
      </div>
    </main>
  );
}
