import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "7", label: "rooms and areas set up" },
  { value: "59", label: "automations running" },
  { value: "6", label: "motorized curtains and blinds" },
  { value: "3", label: "platforms: Alexa, Apple Home, Google Home" },
  { value: "22", label: "lights" },
  { value: "6", label: "door sensors" },
  { value: "3", label: "window sensors" },
  { value: "12", label: "motion sensors" },
  { value: "8", label: "cameras" },
  { value: "2", label: "smart locks" },
  { value: "1", label: "robot vacuum" },
]

const daily = [
  {
    title: "The lights check on you",
    body: "When a room has been empty for a few minutes, the house asks by voice if it should turn the lights off. One word and it is done.",
  },
  {
    title: "The alarm knows who is home",
    body: "When a family phone arrives, the house asks if it should disarm the alarm. Nobody types a code at the door.",
  },
  {
    title: "Cameras where you are",
    body: "Ask from the kitchen and the living room camera shows up on the kitchen display. No phone, no app.",
  },
  {
    title: "Scenes for the day",
    body: "Morning, work mode, off work, nap time, night time and privacy. One tap or one phrase and the lights, curtains and screens follow.",
  },
]

const setup = [
  { title: "Control", body: "Home Assistant runs the logic locally. Alexa, Apple Home and Google Home sit on top, so anyone in the house can use the one they already know." },
  { title: "Lighting and power", body: "Smart lights, wireless wall switches and smart plugs across the house, with motion and presence sensors deciding when they switch." },
  { title: "Security", body: "An alarm panel, door and window contact sensors, a siren and cameras at the porch and living areas." },
  { title: "Comfort", body: "Motorized curtains and blinds, fans, and speakers in the main rooms for announcements and music." },
]

const lessons = [
  { title: "Wired points beat WiFi guesses", body: "Cameras and hubs stay steadier on a cable than on WiFi. A LAN point is cheap to add while the walls are open and costly after." },
  { title: "Neutral wires keep options open", body: "A neutral at the switch box means you can pick almost any smart switch later. Without it, the choice is smaller and the install is harder." },
  { title: "Fewer apps, more habits", body: "People use a smart home when it needs no thought. Voice and normal wall switches matter more than a long list of apps." },
]

export default function MabalacatHomeCaseStudy() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          eyebrow="Case study"
          title={
            <>
              A lived-in home in Mabalacat City, <span className="italic text-primary-ink">running every day.</span>
            </>
          }
          intro="Our first project. It is a real family home, not a showroom, and it is where we test what we recommend before we put it in yours."
        >
          <Button asChild size="lg" className="mt-6 h-12 rounded-full px-7">
            <Link href="/contact">
              Get a quote <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </PageHeader>

        {/* Numbers */}
        <section className="band paper-0 container py-16 lg:py-24">
          <p className="eyebrow mb-4">By the numbers</p>
          <dl className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-background p-8">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="font-display text-7xl leading-none">{s.value}</span>
                  <span className="mt-4 block text-sm text-muted-foreground">{s.label}</span>
                </dd>
              </div>
            ))}
            {/* Fills the empty cell in the last row so the grid lines stay clean */}
            <div aria-hidden className="hidden bg-background sm:block" />
          </dl>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Every count comes straight from the live system, so this is exactly what runs in the house today.
          </p>
        </section>

        {/* Day to day */}
        <section className="band shade-1 container py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-4">Day to day</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">What it actually does.</h2>
            </div>
            <ul className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:col-span-8">
              {daily.map((d) => (
                <li key={d.title} className="bg-background p-7">
                  <h3 className="text-3xl leading-tight">{d.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{d.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What is installed */}
        <section className="band paper-1 container py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-4">What is installed</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">One system, four layers.</h2>
            </div>
            <ol className="lg:col-span-8">
              {setup.map((s, i) => (
                <li key={s.title} className="grid gap-3 border-t border-foreground/15 py-7 first:border-t-0 first:pt-0 sm:grid-cols-[4rem_1fr_1.4fr] sm:gap-8">
                  <span className="font-mono text-sm text-primary-ink">0{i + 1}</span>
                  <h3 className="text-3xl leading-tight">{s.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Lessons */}
        <section className="band shade-2 container py-20 lg:py-28">
          <p className="eyebrow mb-4">What builders can take from it</p>
          <h2 className="mb-12 max-w-2xl text-balance text-4xl leading-tight sm:text-5xl">
            Three things worth doing before the walls close.
          </h2>
          <ul className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-3">
            {lessons.map((l) => (
              <li key={l.title} className="bg-background p-7">
                <h3 className="text-3xl leading-tight">{l.title}</h3>
                <p className="mt-3 text-muted-foreground">{l.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted-foreground">
            More in our{" "}
            <Link href="/for-builders" className="text-foreground underline underline-offset-4">
              pre-wiring checklist for builders
            </Link>
            .
          </p>
        </section>

        {/* CTA */}
        <section className="band shade-3 container py-24 lg:py-32">
          <div className="relative overflow-hidden rounded-xl border border-primary/30 bg-primary/10 px-8 py-16 text-foreground sm:px-14 lg:py-20">
            <h2 className="relative max-w-2xl text-balance text-4xl leading-[1.05] sm:text-6xl">
              Want a home that works like this? <span className="italic text-primary-ink">Tell us about yours.</span>
            </h2>
            <p className="relative mt-5 max-w-lg text-lg text-foreground/70">
              Send us your rooms and what bothers you most. You get a plan and a quote before anything is bought.
            </p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full bg-primary px-7 text-primary-foreground hover:bg-primary/90">
                <Link href="/contact">
                  Get a quote <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-7">
                <Link href="/services">Plan by room</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
