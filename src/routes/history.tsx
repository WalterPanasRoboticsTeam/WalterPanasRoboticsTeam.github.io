import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/history')({
  component: HistoryPage,
  head: () => ({
    meta: [
      {
        title: "History · Panas Robotics",
      },
    ],
  }),
});

function HistoryPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* HERO */}
      <section
        className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32"
        style={{
          backgroundImage: "url('/images/PantherBG.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 mx-auto max-w-[1500px]">
          <a
            href="/"
            className="font-mono text-xs tracking-[0.18em] text-white/70 transition-colors hover:text-white"
          >
            ← BACK TO HOME
          </a>

          <div className="mt-24">
            <p className="font-mono text-[10px] tracking-[0.22em] text-primary">
              01 / OUR HISTORY
            </p>

            <h1 className="mt-5 max-w-5xl font-serif text-7xl leading-[0.9] tracking-[-0.05em] text-white md:text-9xl">
              Our history.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">
              From our first build to where Panas Robotics is today.
            </p>
          </div>
        </div>
      </section>


      {/* HISTORY SECTIONS */}
      <section className="mx-auto max-w-[1500px] px-6 py-24 md:px-12">

        {/* SECTION 01 */}
        <div className="grid items-center gap-12 border-b border-foreground/10 pb-24 md:grid-cols-2 md:gap-20">

          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-primary-foreground">
              2023-2024:CENTERSTAGE
            </p>

            <h2 className="mt-5 font-serif text-5xl tracking-[-0.04em] md:text-6xl">
              Where it started.
            </h2>

            <p className="mt-8 max-w-xl leading-relaxed text-foreground/65">
              Panas Robotics was founded in 2023 under the name of Panther TechSupport. We started as a small group of students who wanted to learn more about robotics and STEM. We built our first robot and competed in our first competition, where we learned a lot and made some great memories. This was the beginning of our journey, and we are proud of how far we have come since then.
            </p>
          </div>

          <div className="aspect-[4/3] overflow-hidden bg-foreground/5">
            <img
              src="/images/HISTORY1.jpg"
              alt="The beginning of Panas Robotics"
              className="h-full w-full object-cover"
            />
          </div>

        </div>


        {/* SECTION 02 */}
        <div className="grid items-center gap-12 border-b border-foreground/10 py-24 md:grid-cols-2 md:gap-20">

          <div className="order-2 md:order-1">
            <div className="aspect-[4/3] overflow-hidden bg-foreground/5">
              <img
                src="/images/HISTORY2.jpg"
                alt="Early Panas Robotics team"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 md:order-2">
            <p className="font-mono text-[10px] tracking-[0.22em] text-primary-foreground">
              2024-2025:INTO THE DEEP
            </p>

            <h2 className="mt-5 font-serif text-5xl tracking-[-0.04em] md:text-6xl">
              Finding our footing.
            </h2>

            <p className="mt-8 max-w-xl leading-relaxed text-foreground/65">
              FTC's "Into the Deep" game was a challenge for our team, but we learned a lot and grew stronger as a result. We competed in several competitions and made it to the elimination round in one of them. This season was a turning point for our team, and we are proud of what we accomplished.
            </p>
          </div>

        </div>


        {/* SECTION 03 */}
        <div className="grid items-center gap-12 border-b border-foreground/10 py-24 md:grid-cols-2 md:gap-20">

          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-primary-foreground">
              2025-2026: DECODE
            </p>

            <h2 className="mt-5 font-serif text-5xl tracking-[-0.04em] md:text-6xl">
              Building something bigger.
            </h2>

            <p className="mt-8 max-w-xl leading-relaxed text-foreground/65">
              The FTC 2025-2026 season, DECODE, was a season of growth and achievement for our team. We built a robot that could navigate the game field and complete tasks with precision. We competed in several competitions, won the sustain award at two different events, and advanced to the state regional competition. This season was a testament to our hard work, dedication, and teamwork.
            </p>
          </div>

          <div className="aspect-[4/3] overflow-hidden bg-foreground/5">
            <img
              src="/images/HISTORY3.jpg"
              alt="Panas Robotics growing as a team"
              className="h-full w-full object-cover"
            />
          </div>

        </div>


        {/* SECTION 04 */}
        <div className="grid items-center gap-12 pt-24 md:grid-cols-2 md:gap-20">

          <div className="order-2 md:order-1">
            <div className="aspect-[4/3] overflow-hidden bg-foreground/5">
              <img
                src="/images/pantherrobot.png"
                alt="Panas Robotics today"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 md:order-2">
            <p className="font-mono text-[10px] tracking-[0.22em] text-primary-foreground">
              2026-2027: BIOBUZZ
            </p>

            <h2 className="mt-5 font-serif text-5xl tracking-[-0.04em] md:text-6xl">
              Where we are now.
            </h2>

            <p className="mt-8 max-w-xl leading-relaxed text-foreground/65">
              Through our journey of the FTC 2026-2027 season, BioBuzz, Presented by RTX, we have continued to grow and evolve as a team. As of now, we have fully established a second team, the Prototype Panthers, alongside our original team, and we are excited to see what the future holds for Panas Robotics. We are committed to continuing our journey of learning, growing, and making a positive impact in our community through STEM and robotics.
            </p>
          </div>

        </div>

      </section>

    </main>
  )
}