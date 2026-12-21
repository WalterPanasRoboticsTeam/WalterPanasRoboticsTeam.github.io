import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight, ChevronDown, Cpu, Menu, MoveRight, Radio, X } from 'lucide-react'
import panaslogo from '../assets/Face.png'

const heroViews = [
  { label: '', title: 'The Team', detail: 'FTC 2025-2026 DECODE UTICA REGIONAL.', image: '/images/PANASLOGO.png', stat: '03 / 08' },
  { label: '', title: 'Panther-Bot', detail: 'THE PANTHER-BOT.', image: '/images/PANTHERBOT2.png', stat: '03 / 07' },
  { label: ' ', title: 'Teamwork', detail: '', image: '/images/PROGRAMMING.jpg', stat: '03 / 07' },
]
const updates = [
  {
    date: '09.12.26',
    tag: 'NEW SEASON',
    title: 'A new season, a new question: how far can we take it?',
    link: 'https://youtu.be/sUH3z5a5S9I?si=1oJWNvgDoEJ3MRAz',
  },
  {
    date: '02.01.26',
    tag: 'NEWS',
    title: 'Panther Tech-Support has made it to regional competitions!',
    link: 'https://www.instagram.com/p/DUOL-GdkbtQ/',
  },
  {
    date: '12.06.25',
    tag: 'NEWS',
    title: 'Panther Tech-Support has achieved the Sustain Award.',
    link: 'https://www.instagram.com/p/DR8PnlSD649/?img_index=1',
  },
]

export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'Panas Robotics · #25122' }, { name: 'description', content: 'Panas Robotics is an FTC team building bold robots and brighter futures.' }] }),
  component: Home,
})

function Home() {
  const [view, setView] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = heroViews[view]
  return (
    <main className="overflow-hidden bg-background">
      <nav className="absolute z-20 flex w-full items-center justify-between px-6 py-6 text-sm text-primary-foreground md:px-12">
      <a href="#top"><img src="/images/Face.png" alt="PANAS Robotics" className="logo"/></a>
        <div className="hidden items-center gap-9 font-mono text-[10px] tracking-[0.2em] md:flex"><a href="#story" className="transition-opacity hover:opacity-60">OUR STORY</a><a href="#updates" className="transition-opacity hover:opacity-60">UPDATES</a><a href="#connect" className="transition-opacity hover:opacity-60">CONNECT</a></div>
        <button aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
      </nav>
      {menuOpen && <div className="absolute right-5 top-16 z-30 flex w-48 flex-col gap-4 bg-accent p-5 font-mono text-xs text-accent-foreground shadow-lg md:hidden"><a href="#story" onClick={() => setMenuOpen(false)}>OUR STORY</a><a href="#updates" onClick={() => setMenuOpen(false)}>UPDATES</a><a href="#connect" onClick={() => setMenuOpen(false)}>CONNECT</a></div>}

      <section id="top" className="relative min-h-[720px] bg-accent text-accent-foreground lg:h-[min(900px,100vh)]">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.14_0.02_264_/_0.84)_0%,oklch(0.14_0.02_264_/_0.5)_43%,oklch(0.14_0.02_264_/_0.08)_100%)]" />
        <img key={active.image} src={active.image} alt="Robotics team building and testing a robot" className="absolute inset-0 h-full w-full object-cover object-center opacity-90 transition-opacity duration-500" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_32%,transparent_0%,oklch(0.14_0.02_264_/_0.18)_55%,oklch(0.14_0.02_264_/_0.55)_100%)]" />
        <div className="relative mx-auto flex min-h-[720px] max-w-[1500px] flex-col justify-end px-6 pb-16 pt-32 md:px-12 md:pb-20 lg:h-full lg:pb-24">
          <div className="mb-auto pt-24 font-mono text-[10px] tracking-[0.18em] text-primary-foreground"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary" />Panas Robotics #25122 / EST. 2024</div>
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_280px]"><div className="max-w-4xl"><p className="mb-5 font-mono text-xs tracking-[0.28em] text-primary">{active.label}</p><h1 className="whitespace-pre-line font-serif text-[clamp(3.7rem,9vw,8.7rem)] leading-[0.87] tracking-[-0.055em]">{active.title}</h1></div><div className="border-l border-primary/60 pl-5 text-sm leading-relaxed text-primary-foreground/80"><p>{active.detail}</p><div className="mt-7 font-mono text-[10px] tracking-[0.18em] text-primary">{active.stat}</div></div></div>
          <div className="mt-12 flex items-center justify-between border-t border-primary-foreground/25 pt-5">
            <div className="flex gap-2">
              {heroViews.map((item, index) => (
                <button
                  key={item.label}
                  onClick={() => setView(index)}
                  aria-label={`Show ${item.label.toLowerCase()}`}
                  aria-pressed={view === index}
                  className={`h-1 transition-all duration-300 ${
                    view === index
                      ? 'w-12 bg-primary'
                      : 'w-5 bg-primary-foreground/50 hover:bg-primary-foreground'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

     <section id="story" className="mx-auto grid max-w-[1500px] gap-14 px-6 py-24 md:px-12 md:py-36 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
  <div>
    <p className="font-mono text-[10px] tracking-[0.22em] text-primary-foreground">
      01 / WHY WE BUILD
    </p>

    <h2 className="mt-5 max-w-md font-serif text-5xl leading-[0.94] tracking-[-0.045em] md:text-7xl">
      The future is a team sport.
    </h2>
  <div>
    <a
      href="/about"
      className="mt-8 inline-block font-mono text-xs tracking-[0.18em] text-primary-foreground uppercase"
    >
      About Panas Robotics →
    </a>
  </div>   
  <div>
    <a
      href="/history"
      className="mt-8 inline-block font-mono text-xs tracking-[0.18em] text-primary-foreground uppercase"
    >
      Our History →
    </a>
  </div>  
  <div>
    <a
      href="/sponsors"
      className="mt-8 inline-block font-mono text-xs tracking-[0.18em] text-primary-foreground uppercase"
    >
      Our Sponsors →
    </a>
  </div>  
  </div>
        <div className="max-w-xl lg:pt-16">
          <p className="text-xl leading-relaxed md:text-2xl">Panas Robotics is a student-led built around one simple belief: the best way to learn engineering is to make something that has to work.</p>
          <p className="mt-7 max-w-md text-sm leading-relaxed text-muted-foreground">We prototype fast, debug together, and show up for the people around us. Every season is a new chance to make the robot smarter—and make the room around it bigger.</p>
          <div className="mt-12 flex items-center gap-5 border-t border-border pt-5 font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
            <Cpu size={20} className="text-primary-foreground" /> DESIGN / BUILD / REPEAT <MoveRight size={18} className="ml-auto text-primary-foreground" />
          </div>
        </div>
      </section>

      <section className="bg-accent px-6 py-20 text-accent-foreground md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-14 md:grid-cols-3">
          <div>
  <p className="font-mono text-[10px] tracking-[0.22em] text-primary-foreground">
    02 / BY THE NUMBERS
  </p>

  <p className="mt-8 font-serif text-7xl tracking-[-0.06em]">
    25122
  </p>

  <p className="mt-2 font-mono text-[10px] tracking-[0.18em] text-primary-foreground/60">
    OUR FTC NUMBER
  </p>
  <div>
    <a
      href="/seniorteam"
      className="mt-8 inline-flex items-center gap-2 border-b border-primary pb-2 font-mono text-xs tracking-[0.16em] text-primary-foreground transition-opacity hover:opacity-65"
    >
      MEET THE SENIOR TEAM →
    </a>
  </div>
  
  <div>
    <a
      href="/robot"
      className="mt-8 inline-flex items-center gap-2 border-b border-primary pb-2 font-mono text-xs tracking-[0.16em] text-primary-foreground transition-opacity hover:opacity-65"
    >
      THE ROBOT →
    </a>
  </div>
</div>
          <div className="border-t border-primary-foreground/20 pt-5">
            <p className="font-serif text-3xl leading-tight">More than a robot.</p>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/65">Panas Robotics is more than just a FTC team, we help elementary school students to explore their interests in science, technology, engineering, and math.</p>
          </div>
          <div className="border-t border-primary-foreground/20 pt-5">
            <p className="font-serif text-3xl leading-tight">Built with passion and dedication.</p>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/65">We do everything we can to ensure our students have the best learning experience possible. Along with this, we strive to foster a supportive and inclusive environment where every student can thrive.</p>
          </div>
        </div>
      </section>

      <section
  id="updates"
  className="mx-auto max-w-[1500px] px-6 py-24 md:px-12 md:py-36"
>
  <div className="mb-12 flex items-end justify-between border-b border-border pb-5">
    <div>
      <p className="font-mono text-[10px] tracking-[0.22em] text-primary-foreground">
        03 / LATEST FROM THE WORKSHOP
      </p>
      <h2 className="mt-4 font-serif text-5xl tracking-[-0.045em] md:text-6xl">
        Field notes
      </h2>
    </div>

    <Radio className="hidden text-primary-foreground md:block" size={28} />
  </div>

  <div>
    {updates.map((update) => (
      <a
        key={update.date}
        href={update.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group grid gap-4 border-b border-border py-7 transition-colors hover:bg-secondary md:grid-cols-[140px_150px_1fr_24px] md:items-center md:px-4"
      >
        <span className="font-mono text-[10px] text-muted-foreground">
          {update.date}
        </span>

        <span className="font-mono text-[10px] tracking-[0.15em] text-primary">
          {update.tag}
        </span>

        <h3 className="max-w-2xl font-serif text-2xl leading-tight md:text-3xl">
          {update.title}
        </h3>

        <ArrowUpRight
          className="text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
          size={20}
        />
      </a>
    ))}
  </div>
</section>

      <section id="connect" className="relative overflow-hidden bg-primary px-6 py-24 text-primary-foreground md:px-12 md:py-32">
        <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full border-[1px] border-primary-foreground/20" />
        <div className="absolute -right-4 -top-24 h-64 w-64 rounded-full border-[1px] border-primary-foreground/20" />
        <div className="relative mx-auto flex max-w-[1500px] flex-col justify-between gap-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-primary-foreground/70">04 / COME SAY HELLO</p>
            <h2 className="mt-5 max-w-3xl font-serif text-5xl leading-[0.92] tracking-[-0.05em] md:text-8xl">Follow our<br />socials.</h2>
          </div>
          <div className="max-w-xs">
            <p className="text-sm leading-relaxed text-primary-foreground/75">Want to see what we are up to? Follow our Instagram and Youtube to catch the latest news.</p>
            <div>
              <a href="https://www.instagram.com/wphs.ftc_robotics/" className="mt-7 inline-flex items-center gap-3 border-b border-primary-foreground pb-2 font-mono text-xs tracking-[0.12em] transition-opacity hover:opacity-65">INSTAGRAM <ArrowUpRight size={16} /></a>
            </div>
            <div>
              <a href="https://www.youtube.com/channel/UC3bk64Tx6OxN2RQK0BUc5KQ" className="mt-7 inline-flex items-center gap-3 border-b border-primary-foreground pb-2 font-mono text-xs tracking-[0.12em] transition-opacity hover:opacity-65">YOUTUBE <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      <footer className="flex flex-col justify-between gap-5 bg-accent px-6 py-7 text-primary-foreground md:flex-row md:items-center md:px-12"><span className="font-mono text-[10px] tracking-[0.17em]">PANAS ROBOTICS / FTC #25122</span><span className="font-mono text-[10px] tracking-[0.17em] text-primary-foreground/50">MADE BY THE TEAM, FOR THE TEAM</span><a href="#top" className="flex items-center gap-2 font-mono text-[10px] tracking-[0.17em] hover:text-primary">BACK TO TOP <ArrowUpRight size={15} /></a></footer>
    </main>
  )
}
