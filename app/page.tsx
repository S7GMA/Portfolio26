import Link from "next/link"

export default function ChooserPage() {
  return (
    <main
      className="relative min-h-svh w-full overflow-hidden text-[#F4E9EA]"
      style={{ fontFamily: "var(--font-inter), sans-serif" }}
    >
      {/* Background */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 18% 6%, rgba(107,45,130,.30) 0%, transparent 55%)," +
            "radial-gradient(ellipse 60% 48% at 90% 14%, rgba(205,162,92,.10) 0%, transparent 55%)," +
            "radial-gradient(ellipse 65% 55% at 12% 88%, rgba(196,127,160,.16) 0%, transparent 55%)," +
            "radial-gradient(ellipse 55% 45% at 85% 92%, rgba(107,45,130,.22) 0%, transparent 55%)," +
            "linear-gradient(165deg, #150810 0%, #1c0c17 45%, #2c0f1f 100%)",
        }}
      />

      <div className="mx-auto flex min-h-svh max-w-5xl flex-col items-center justify-center px-5 py-20">
        {/* Header */}
        <header className="mb-14 text-center">
          <div
            className="mb-5 flex items-center justify-center gap-3 text-[11px] uppercase tracking-[2px] text-[#E9CA8E]"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            <span className="h-px w-7 bg-[#E9CA8E]" />
            DannyBoy Studios
            <span className="h-px w-7 bg-[#E9CA8E]" />
          </div>
          <h1
            className="text-balance text-4xl font-medium leading-[1.1] sm:text-5xl md:text-6xl"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            Daniel Gonzalez III
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-[15px] font-light leading-relaxed text-[#F4E9EA]/60">
            Full-stack developer, product owner, and founder. Choose how you&apos;d like to experience the portfolio.
          </p>
        </header>

        {/* Cards */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
          <ExperienceCard
            href="/velvet"
            index="01"
            title="Velvet Edition"
            subtitle="Editorial / Refined"
            description="A cinematic, plum-and-gold editorial portfolio with custom cursor, motion reveals, and a curated view of the work."
            accent="#CDA25C"
            tags={["Editorial", "Motion", "Recommended"]}
          />
          <ExperienceCard
            href="/ide"
            index="02"
            title="IDE Edition"
            subtitle="Interactive / Developer"
            description="Boot into a full desktop and IntelliJ-style IDE. Explore the portfolio as a living codebase, files, tabs, and all."
            accent="#58A6FF"
            tags={["Interactive", "Desktop", "For devs"]}
          />
        </div>

        <footer
          className="mt-14 text-[11px] tracking-wide text-[#F4E9EA]/34"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          Two builds, same person. Pick your medium.
        </footer>
      </div>
    </main>
  )
}

function ExperienceCard({
  href,
  index,
  title,
  subtitle,
  description,
  accent,
  tags,
}: {
  href: string
  index: string
  title: string
  subtitle: string
  description: string
  accent: string
  tags: string[]
}) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col overflow-hidden rounded-md border border-[rgba(205,162,92,0.28)] bg-gradient-to-b from-[#3a1428] to-[#2c0f1f] p-8 shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition-colors duration-300 hover:border-[rgba(205,162,92,0.55)]"
    >
      <span
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg,transparent,rgba(205,162,92,0.55),transparent)" }}
      />
      <div className="mb-6 flex items-center justify-between">
        <span
          className="text-[11px] tracking-[1px] text-[#F4E9EA]/40"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          {index}
        </span>
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: accent }} />
      </div>

      <h2 className="text-2xl font-medium text-[#F4E9EA]" style={{ fontFamily: "var(--font-fraunces), serif" }}>
        {title}
      </h2>
      <p
        className="mt-1 text-[11px] uppercase tracking-[1.5px]"
        style={{ color: accent, fontFamily: "var(--font-jetbrains), monospace" }}
      >
        {subtitle}
      </p>

      <p className="mt-4 flex-1 text-[14px] font-light leading-relaxed text-[#F4E9EA]/60">{description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-sm border border-[rgba(205,162,92,0.28)] px-2.5 py-1 text-[10px] tracking-[0.4px] text-[#F4E9EA]/70"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-7 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[1px] text-[#E9CA8E]">
        Enter
        <span className="transition-transform duration-300 group-hover:translate-x-1.5">&rarr;</span>
      </div>
    </Link>
  )
}
