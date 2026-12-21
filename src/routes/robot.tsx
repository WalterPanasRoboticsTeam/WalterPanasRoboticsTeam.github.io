import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/robot')({
  component: RobotPage,
  head: () => ({
    meta: [
      {
        title: "Robot · Panas Robotics",
      },
    ],
  }),
});

function RobotPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* HERO */}
      <section
        className="relative flex min-h-screen flex-col overflow-hidden px-6 py-12 md:px-12"
        style={{
          backgroundImage: "url('/images/PantherBG.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >

        {/* Background Overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col">

          {/* Back Button */}
          <a
            href="/"
            className="font-mono text-xs tracking-[0.18em] text-white/70 transition-colors hover:text-white"
          >
            ← BACK TO HOME
          </a>

          {/* Title */}
          <div className="mt-24">
            <p className="font-mono text-[10px] tracking-[0.22em] text-primary-foreground">
              01 / THE ROBOT
            </p>

            <h1 className="mt-5 font-serif text-7xl leading-[0.9] tracking-[-0.05em] text-primary-foreground md:text-9xl">
              The PANTHER-BOT: DECODE.
            </h1>

            <p className="mt-6 font-mono text-sm tracking-[0.18em] text-primary-foreground/60">
              FTC #25122
            </p>
          </div>

          {/* 3D MODEL */}
          <div className="mt-16 flex flex-1 items-center justify-center pb-12">

            <div className="w-full max-w-5xl overflow-hidden border border-white/15 bg-black/40">
              <img
                src="/images/PANTHERBOT2.png"
                title="Panas Robotics: CONCEPT OF ROBOT"
                className="h-[600px] w-full"
                allowFullScreen
              />
            </div>

          </div>

        </div>
      </section>

    </main>
  )
}