import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/sponsors')({
  head: () => ({
    meta: [
      {
        title: 'Sponsors · Panas Robotics #25122',
      },
      {
        name: 'description',
        content:
          'Meet the organizations supporting Panas Robotics and the Panther-Bot.',
      },
    ],
  }),

  component: SponsorsPage,
})

function SponsorsPage() {
  return (
    <main className="min-h-screen bg-background text-primary-foreground">

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-[75vh] overflow-hidden">

        {/* Background */}
        {/* Background */}
<div className="absolute inset-0">
  <img
    src="/images/PantherBG.png"
    alt=""
    className="h-full w-full object-cover opacity-100"
  />

  <div className="absolute inset-0 bg-black/30" />
  <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-background" />
</div>

        {/* Content */}
        <div className="relative z-10 mx-auto flex min-h-[75vh] max-w-7xl flex-col justify-between px-6 py-10 lg:px-12">

          {/* Top navigation */}
          <div className="flex items-center justify-between">

            <Link
              to="/"
              className="font-mono text-xs tracking-[0.18em] text-white/60 transition-colors hover:text-white"
            >
              ← BACK TO HOME
            </Link>

            <span className="font-mono text-xs tracking-[0.18em] text-white/40">
              PANAS ROBOTICS · FTC #25122
            </span>

          </div>

          {/* Hero text */}
          <div className="max-w-5xl pb-10">

            <p className="mb-6 font-mono text-xs tracking-[0.3em] text-primary">
              OUR SPONSORS
            </p>

            <h1 className="text-6xl font-black uppercase leading-[0.85] tracking-tight sm:text-7xl md:text-8xl lg:text-[9rem]">
              BUILT
              <br />
              TOGETHER.
            </h1>

            <p className="mt-10 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
              Robotics is a team effort. Our sponsors help provide the
              resources, opportunities, and support that allow Panas Robotics
              to design, build, compete, and inspire.
            </p>

          </div>

        </div>
      </section>


      {/* =========================================================
          SPONSORS INTRO
      ========================================================= */}
      <section className="border-t border-white/10">

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

            <div>
              <p className="font-mono text-xs tracking-[0.25em] text-primary">
                01 / OUR SPONSORS
              </p>

              <h2 className="mt-5 text-4xl font-bold uppercase tracking-tight md:text-5xl">
                SUPPORTING
                <br />
                THE NEXT
                <br />
                GENERATION.
              </h2>
            </div>

            <div className="max-w-2xl">

              <p className="text-lg leading-relaxed text-white/60">
                Every season brings new challenges. From engineering and
                fabrication to outreach and competition, our sponsors help
                make it possible for our team to continue pushing forward.
              </p>

              <p className="mt-6 text-lg leading-relaxed text-white/60">
                We are proud to recognize the organizations that invest in
                our students and support the future of STEM education.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =========================================================
          SPONSOR CARDS
      ========================================================= */}
      <section className="border-t border-white/10">

        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">

          <div className="grid gap-6 md:grid-cols-2">


            {/* SONY */}
            <article className="group relative min-h-[500px] overflow-hidden border border-white/15 bg-white/[0.03]">

              {/* Number */}
              <div className="absolute right-6 top-6 font-mono text-xs tracking-[0.2em] text-white/30">
                SPONSOR / 01
              </div>

              <div className="flex h-full flex-col justify-between p-8 md:p-12">

                <div>

                  <div className="flex h-32 items-center justify-center border border-white/10 bg-white p-8">
                    <img
                      src="/images/SONY.png"
                      alt="Sony"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <p className="mt-10 font-mono text-xs tracking-[0.2em] text-primary">
                    TECHNOLOGY · INNOVATION
                  </p>

                  <h3 className="mt-3 text-4xl font-bold uppercase">
                    SONY
                  </h3>

                  <p className="mt-5 max-w-lg leading-relaxed text-white/50">
                    Panas Robotics is proud to have Sony as one of our valued sponsors. Sony's support helps our team continue developing our robotics skills, competing in FTC, and pursuing new ideas both on and off the competition field. Their contribution plays an important role in helping our team grow, innovate, and prepare for the challenges of each season.
We are incredibly grateful to Sony for supporting Panas Robotics and helping us pursue our passion for technology, engineering, and robotics.

                  </p>

                </div>

                <div className="mt-12 border-t border-white/10 pt-5">
                  <span className="font-mono text-xs tracking-[0.15em] text-white/30">
                    PANAS ROBOTICS · #25122
                  </span>
                </div>

              </div>

            </article>


            {/* SIGNS INK */}
            <article className="group relative min-h-[500px] overflow-hidden border border-white/15 bg-white/[0.03]">

              {/* Number */}
              <div className="absolute right-6 top-6 font-mono text-xs tracking-[0.2em] text-white/30">
                SPONSOR / 02
              </div>

              <div className="flex h-full flex-col justify-between p-8 md:p-12">

                <div>

                  <div className="flex h-32 items-center justify-center border border-white/10 bg-white p-8">
                    <img
                      src="/images/signs_ink.png"
                      alt="Signs INK"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <p className="mt-10 font-mono text-xs tracking-[0.2em] text-primary">
                    DESIGN · COMMUNITY
                  </p>

                  <h3 className="mt-3 text-4xl font-bold uppercase">
                    SIGNS INK
                  </h3>

                  <p className="mt-5 max-w-lg leading-relaxed text-white/50">
                    Panas Robotics is proud to have Signs Ink as one of our valued sponsors. Their support helps our team present ourselves professionally and proudly throughout the FTC season. From team branding to materials that help us represent Panas Robotics, Signs Ink plays an important role in helping our team stand out at competitions and events.
We sincerely appreciate Signs Ink for supporting our team and helping us showcase our identity, creativity, and passion for robotics.

                  </p>

                </div>

                <div className="mt-12 border-t border-white/10 pt-5">
                  <span className="font-mono text-xs tracking-[0.15em] text-white/30">
                    PANAS ROBOTICS · #25122
                  </span>
                </div>

              </div>

            </article>

          </div>

        </div>
      </section>


      {/* =========================================================
          THANK YOU
      ========================================================= */}
      <section className="border-t border-white/10">

        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-12">

          <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">

            <div>

              <p className="font-mono text-xs tracking-[0.25em] text-primary">
                02 / THANK YOU
              </p>

              <h2 className="mt-5 max-w-4xl text-5xl font-bold uppercase leading-none tracking-tight md:text-7xl">
                OUR SUCCESS
                <br />
                STARTS WITH
                <br />
                OUR COMMUNITY.
              </h2>

            </div>

            <div className="max-w-sm">

              <p className="text-sm leading-relaxed text-white/50">
                Thank you to our sponsors for believing in our team and
                helping us create opportunities for students through
                engineering, robotics, and STEM.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <footer className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 font-mono text-[10px] tracking-[0.16em] text-white/30 md:flex-row md:items-center md:justify-between lg:px-12">

          <span>
            PANAS ROBOTICS · FTC #25122
          </span>

          <span>
            EST. 2023 · WALTER PANAS HIGH SCHOOL
          </span>

        </div>

      </footer>

    </main>
  )
}