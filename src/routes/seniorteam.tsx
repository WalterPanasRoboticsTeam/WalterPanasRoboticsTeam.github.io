import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/seniorteam')({
  head: () => ({
    meta: [
      {
        title: 'Meet the Team · Panas Robotics',
      },
    ],
  }),
  component: TeamPage,
})

function TeamPage() {
  return (
    <main className="min-h-screen bg-background">
      
      {/* HERO */}
<section
  className="relative overflow-hidden bg-accent px-6 py-20 text-accent-foreground md:px-12 md:py-28"
  style={{
    backgroundImage: "url('/images/PantherBG.png')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-accent/75"></div>

  {/* Hero Content */}
  <div className="relative z-10 mx-auto max-w-[1500px]">

    <a
      href="/"
      className="font-mono text-xs tracking-[0.18em] text-primary-foreground/70 transition-colors hover:text-primary"
    >
      ← BACK TO HOME
    </a>

    <div className="mt-24">

      <p className="font-mono text-[10px] tracking-[0.22em] text-primary">
        01 / THE PEOPLE
      </p>

      <h1 className="mt-5 max-w-4xl font-serif text-6xl leading-[0.9] tracking-[-0.05em] md:text-8xl">
        Meet the team.
      </h1>

      <p className="mt-8 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
        The people behind Panas Robotics #25122.
      </p>

    </div>

  </div>
</section>


      {/* TEAM MEMBERS */}
      <section className="mx-auto max-w-[1500px] px-6 py-24 md:px-12 md:py-36">
        
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

          {/* TEAM MEMBER 1 */}
          <div>
            <img
              src="/images/MARERRO.jpg"
              alt="Team Member 1"
              className="aspect-[4/5] w-64 object-cover"
            />

            <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-primary-foreground">
              TEAM COACH
            </p>

            <h2 className="mt-2 font-serif text-3xl">
              Coach Marrero
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              COACH / MENTOR
            </p>
          </div>


          {/* TEAM MEMBER 2 */}
          <div>
            <img
              src="/images/PERSUAD.png"
              alt="Team Member 2"
              className="aspect-[4/5] w-64 object-cover"
            />

            <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-primary-foreground:60">
              SENIOR TEAM LEADER
            </p>

            <h2 className="mt-2 font-serif text-3xl">
              Nickolas
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              LEADER / PROGRAMMER
            </p>
          </div>


          {/* TEAM MEMBER 3 */}
          <div>
            <img
              src="/images/MARTIN.png"
              alt="Team Member 3"
              className="aspect-[4/5] w-64 object-cover"
            />

            <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-primary-foreground:60">
              TEAM COACH
            </p>

            <h2 className="mt-2 font-serif text-3xl">
              Coach Martin
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              COACH / MENTOR
            </p>
          </div>

<div>
            <img
              src="/images/CAIDEN.jpg"
              alt="Team Member 3"
              className="aspect-[4/5] w-64 object-cover"
            />

            <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-primary-foreground">
              SENOIR TEAM MEMBER
            </p>

            <h2 className="mt-2 font-serif text-3xl">
              Caiden
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              C.A.D. DESIGNER / BUILDER
            </p>
          </div>

<div>
            <img
              src="/images/MASON.jpg"
              alt="Team Member 3"
              className="aspect-[4/5] w-64 object-cover"
            />

            <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-primary-foreground">
              SENOIR TEAM MEMBER
            </p>

            <h2 className="mt-2 font-serif text-3xl">
              Mason
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              OUTREACH LEADER
            </p>
          </div>
          <div>
            <img
              src="/images/HASSEN.jpg"
              alt="Team Member 3"
              className="aspect-[4/5] w-64 object-cover"
            />

            <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-primary-foreground">
              SENOIR TEAM MEMBER
            </p>

            <h2 className="mt-2 font-serif text-3xl">
              Hassen
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              PROGRAMMER / BUILDER
            </p>
          </div>
<div>
            <img
              src="/images/THOMAS.jpg"
              alt="Team Member 3"
              className="aspect-[4/5] w-64 object-cover"
            />

            <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-primary-foreground">
              SENIOR TEAM MEMBER
            </p>

            <h2 className="mt-2 font-serif text-3xl">
              Thomas
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              PROGRAMMER
            </p>
          </div>

        <div>
            <img
              src="/images/CINDY.png"
              alt="Team Member 3"
              className="aspect-[4/5] w-64 object-cover"
            />

            <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-primary-foreground:60">
              SENOIR TEAM MEMBER
            </p>

            <h2 className="mt-2 font-serif text-3xl">
              Cindy
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              BUILDER
            </p>
          </div>
          <div>
            <img
              src="/images/MARINELLI.png"
              alt="Team Member 3"
              className="aspect-[4/5] w-64 object-cover"
            />

            <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-primary-foreground:60">
              SENOIR TEAM MEMBER
            </p>

            <h2 className="mt-2 font-serif text-3xl">
              Marinelli
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              BUILDER
            </p>
          </div>
        </div>
        <div>
            <img
              src="/images/GUISTINO.png"
              alt="Team Member 3"
              className="aspect-[4/5] w-64 object-cover"
            />

            <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-primary-foreground:60">
              SENOIR TEAM MEMBER
            </p>

            <h2 className="mt-2 font-serif text-3xl">
              Giustino
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              OUTREACH MEMBER
            </p>
          </div>
      </section>


      {/* FOOTER */}
      <footer className="flex flex-col justify-between gap-5 bg-accent px-6 py-7 text-primary-foreground md:flex-row md:items-center md:px-12">
        
        <span className="font-mono text-[10px] tracking-[0.17em]">
          PANAS ROBOTICS / FTC #25122
        </span>

        <span className="font-mono text-[10px] tracking-[0.17em] text-primary-foreground/50">
          MADE BY THE TEAM, FOR THE TEAM
        </span>

        <a
          href="/"
          className="flex items-center gap-2 font-mono text-[10px] tracking-[0.17em] hover:text-primary"
        >
          BACK TO HOME
        </a>

      </footer>

    </main>
  )
}
