import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      {
        title: "About · Panas Robotics",
      },
    ],
  }),
});

function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* About Hero */}
      <section
        className="relative min-h-[70vh] overflow-hidden"
        style={{
          backgroundImage: "url('/images/PantherBG.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >{/* Back to Home */}
<div className="absolute left-6 top-6 z-20 md:left-12 md:top-8">
  <a
    href="/"
    className="font-mono text-xs tracking-[0.18em] text-white/80 uppercase transition-colors hover:text-[#ffd23d]"
  >
    ← BACK TO HOME
  </a>
</div>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-6xl items-end px-6 py-24">
          <div>
            <p className="mb-4 font-mono text-sm tracking-[0.25em] text-[#ffd23d] uppercase">
              PANAS ROBOTICS · FTC #25122
            </p>

            <h1 className="text-5xl font-bold tracking-tight text-white md:text-7xl">
              About Us
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Meet the students, ideas, and determination behind Panas
              Robotics.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-4xl">
          <p className="font-mono text-sm tracking-[0.2em] text-[#ffd23d] uppercase">
            01 / WHO WE ARE
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            More than just a robot.
          </h2>

          <p className="mt-8 text-lg leading-8 text-white">
            Panas Robotics is a FIRST® Tech Challenge (FTC) school-based
            robotics team from Walter Panas High School in Cortlandt Manor, NY.
            Last year, during the 2025-2026 season, we competed in the DECODE game and won the sustain award at two different competitions. We are a team of students who are passionate about STEM and robotics, and we are committed to learning, growing, and making a positive impact in our community.
          </p>
        </div>
      </section>

      {/* Team Topics */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6">

          {/* Build */}
          <div className="grid items-center gap-10 border-b border-border py-20 md:grid-cols-[1fr_400px]">
            <div>
              <p className="font-mono text-sm tracking-[0.2em] text-[#ffd23d] uppercase">
                02 / BUILD
              </p>

              <h2 className="mt-4 text-4xl font-bold tracking-tight">
                Engineering
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white">
                When it comes to building a robot, we take a hands-on approach. Our team
              members learn to design, build, and program robots that can compete
              in the FTC game. We also learn about engineering principles,
              teamwork, and problem-solving.


              </p>
            </div>

            <img
              src="/images/ROBOTWORKDECODE.jpg"
              alt="Panas Robotics team working on the robot"
              className="h-64 w-full rounded-sm object-cover"
            />
          </div>

          {/* Competition */}
          <div className="grid items-center gap-10 border-b border-border py-20 md:grid-cols-[1fr_400px]">
            <div>
              <p className="font-mono text-sm tracking-[0.2em] text-[#ffd23d] uppercase">
                03 / COMPETE
              </p>

              <h2 className="mt-4 text-4xl font-bold tracking-tight">
                Competition
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white">
                While we are at competitions, we learn to work under pressure, adapt to new challenges, and communicate effectively with our team members. We also learn to use gracious professionalism and the rules of the game, and to celebrate our successes and learn from our failures.
              </p>
            </div>

            <img
              src="/COMPETITIONTALKJUDGE.jpg"
              alt="Panas Robotics robot competing"
              className="h-64 w-full rounded-sm object-cover"
            />
          </div>

          {/* Outreach */}
          <div className="grid items-center gap-10 border-b border-border py-20 md:grid-cols-[1fr_400px]">
            <div>
              <p className="font-mono text-sm tracking-[0.2em] text-[#ffd23d] uppercase">
                04 / CONNECT
              </p>

              <h2 className="mt-4 text-4xl font-bold tracking-tight">
                Outreach
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white">
                Our team is committed to sharing our love of STEM with our community. We participate in outreach events, such as elementary school visits, school club fairs, and STEM workshops. We also mentor younger students and help them get involved in robotics and learn the first team ethos.
              </p>
            </div>

            <img
              src="/images/OUTREACHTEACHINGSTICK.png"
              alt="Panas Robotics participating in outreach"
              className="h-64 w-full rounded-sm object-cover"
            />
          </div>

        </div>
      </section>
    </main>
  );
}