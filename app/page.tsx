import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SmartHome3D } from "@/components/home-3d/smart-home-3d"
import { ExplainerVideo } from "@/components/explainer-video"
import { FeatureCarousel } from "@/components/feature-carousel"
import { platformList } from "@/lib/platforms"

const platformImages: Record<string, { src: string; alt: string }> = {
  alexa: { src: "/devices/alexa/echo-show.webp", alt: "Amazon Echo Show" },
  "apple-home": { src: "/devices/apple-home/homepod.webp", alt: "Apple HomePod" },
  "google-home": { src: "/devices/google-home/nest-hub.webp", alt: "Google Nest Hub" },
}


const steps = [
  {
    n: "01",
    title: "Tell us about your home",
    body: "Pick a service and list what you want room by room, or just message us what annoys you most. Lights you forget, a door you worry about, an aircon you leave on.",
  },
  {
    n: "02",
    title: "We plan it and quote it",
    body: "You get a list of what goes where and what it costs, before anything is bought. Change it as many times as you like.",
  },
  {
    n: "03",
    title: "We install and set it up",
    body: "Devices get mounted, connected to your WiFi and tied together, then we show you the app and the scenes so the whole household can use it.",
  },
]

const setups = [
  {
    title: "Smart lighting",
    body: "Bulbs, strips and switches that follow a schedule or a scene, and still work with the wall switch.",
    href: "/services/lighting",
  },
  {
    title: "Security",
    body: "Smart door locks and CCTV cameras with alerts on your phone, so you can check the gate from the office.",
    href: "/services/security",
  },
  {
    title: "Climate",
    body: "Aircon control, fan switches, curtains and temperature sensors, so the room is cool when you get there, not all day.",
    href: "/services/climate",
  },
  {
    title: "Automation",
    body: "Smart hubs, scene buttons and voice control. Routines that keep working even when the internet drops.",
    href: "/services/automation",
  },
  {
    title: "Media control",
    body: "Multi-room audio and TV control that tie into scenes, like movie night in one tap.",
    href: "/services/media-control",
  },
  {
    title: "Appliances",
    body: "Smart plugs, pet feeders, purifiers and robot vacuums. Turn off the iron from your phone.",
    href: "/services/appliances",
  },
]

const areas = [
  { name: "Pampanga", href: "/areas/pampanga", note: "Smart home installation in Angeles, Mabalacat, San Fernando and nearby" },
  { name: "Tarlac", href: "/areas/tarlac", note: "Smart home installation in Tarlac City and nearby" },
  { name: "Bulacan", href: "/areas/bulacan", note: "Smart home installation in Malolos, Meycauayan and nearby" },
]

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="band shade-1 relative overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.1.0&q=80&fm=jpg&crop=entropy&cs=srgb&w=2400"
            alt="Modern house with a lit doorway at dusk"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/70" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
          <div className="container relative grid grid-cols-1 items-center gap-12 pb-20 pt-12 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-20">
          <div className="min-w-0 lg:col-span-5">
            <p className="eyebrow mb-6">
              Smart home installer · Central Luzon
            </p>
            <h1
              className="text-balance text-5xl leading-[1.02] sm:text-6xl lg:text-[3.6rem] xl:text-[4rem]"
            >
              Smart home setup in <span className="italic text-primary-ink">Pampanga, Tarlac and Bulacan.</span>
            </h1>
            <p
              className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground"
            >
              We plan, supply and install smart lights, door locks, CCTV cameras and aircon control that work
              with Alexa, Google Home and Home Assistant. Tap the house to see how it feels.
            </p>
            <div
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Button asChild size="lg" className="h-12 rounded-full px-7">
                <Link href="/contact">
                  Get a quote <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="h-12 rounded-full px-5">
                <Link href="/services">Our services</Link>
              </Button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <SmartHome3D />
          </div>
          </div>
        </section>

        {/* Explainer video */}
        <section className="band shade-2 container py-20 lg:py-28">
          <div className="mx-auto max-w-4xl">
            <p className="eyebrow mb-4">60 second overview</p>
            <h2 className="mb-8 max-w-2xl text-balance text-4xl leading-tight sm:text-5xl">
              See how Smarter Home PH works.
            </h2>
            <ExplainerVideo />
          </div>
        </section>

        {/* Why us */}
        <section className="band paper-1 container py-20 lg:py-28">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow mb-4">Our commitment</p>
            <h2 className="text-balance text-4xl leading-tight sm:text-5xl">
              A smart home that is planned, installed and explained.
            </h2>
          </div>
          <FeatureCarousel />
        </section>

        {/* Platforms */}
        <section className="band paper-0 container py-24 lg:py-32">
          <div className="mb-14 max-w-2xl">
            <p className="eyebrow mb-4">Pick your platform</p>
            <h2 className="text-balance text-4xl leading-tight sm:text-5xl">
              Alexa, Apple Home or Google Home. We set up all three.
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3 [&:hover>a:not(:hover)]:opacity-50">
            {platformList.map((p) => (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                className="group relative flex min-h-[26rem] flex-col justify-between overflow-hidden rounded-lg border bg-black p-8 text-white transition-opacity duration-300"
              >
                <Image
                  src={platformImages[p.slug].src}
                  alt={platformImages[p.slug].alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-black/60 transition-colors duration-300 group-hover:bg-black/45" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: "radial-gradient(circle at 50% 100%, rgba(255,255,255,0.28), transparent 65%)" }}
                />
                <div className="relative">
                  <p className="font-display text-5xl leading-none text-white">{p.name}</p>
                  <p className="mt-5 max-w-xs text-white/80">{p.short}</p>
                </div>
                <p className="relative mt-8 inline-flex items-center gap-1 text-sm text-white underline-offset-4 group-hover:underline">
                  {p.name} setup <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="band paper-1 container py-20 lg:py-28">
          <div
            className="relative overflow-hidden rounded-3xl bg-cover bg-center"
            style={{ backgroundImage: "url('/images/how-it-works-bg.jpg')" }}
          >
            <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
            <div className="relative grid gap-12 px-6 py-16 text-white sm:px-10 lg:grid-cols-12 lg:px-16 lg:py-24">
              <div className="lg:col-span-4">
                <p className="eyebrow mb-4 !text-white/70">How it works</p>
                <h2 className="text-balance text-4xl leading-tight text-white sm:text-5xl">How a smart home install works.</h2>
              </div>
              <ol className="lg:col-span-8">
                {steps.map((s) => (
                  <li key={s.n} className="grid gap-4 border-t border-white/20 py-8 first:border-t-0 first:pt-0 sm:grid-cols-[5rem_1fr] sm:gap-8">
                    <span className="font-mono text-sm text-white/70">{s.n}</span>
                    <div>
                      <h3 className="text-3xl leading-tight text-white">{s.title}</h3>
                      <p className="mt-3 max-w-xl leading-relaxed text-white/80">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* What we set up */}
        <section className="band paper-0">
          <div className="container py-24 lg:py-32">
            <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow mb-4">What we set up</p>
                <h2 className="max-w-xl text-balance text-4xl leading-tight sm:text-5xl">
                  Smart home devices we install.
                </h2>
              </div>
              <Link href="/services" className="inline-flex items-center gap-1 text-sm underline-offset-4 hover:underline">
                All services <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <ul className="border-b border-foreground/20">
              {setups.map((item) => (
                <li key={item.title} className="border-t border-foreground/20">
                  <Link
                    href={item.href}
                    className="group grid items-baseline gap-2 py-7 transition-colors hover:bg-background/60 sm:grid-cols-[1fr_1.2fr_auto] sm:gap-10 sm:px-2"
                  >
                    <h3 className="text-4xl leading-none transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl">
                      {item.title}
                    </h3>
                    <p className="max-w-md text-muted-foreground">{item.body}</p>
                    <ArrowUpRight className="hidden h-6 w-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary-ink sm:block" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Proof */}
        <section className="band paper-1 container py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-4">Proof, not promises</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">
                We run it at home first.
              </h2>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                Our first project is a lived-in home in Mabalacat City. Alexa, Apple Home and Google Home, 59
                automations and motorized curtains, running every day.
              </p>
              <Link
                href="/case-studies/mabalacat-home"
                className="mt-8 inline-flex items-center gap-1 text-sm underline underline-offset-4"
              >
                Read the case study <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border bg-border lg:col-span-5">
              {[
                ["7", "rooms"],
                ["59", "automations"],
                ["3", "platforms"],
              ].map(([v, l]) => (
                <div key={l} className="bg-background p-6">
                  <dd className="font-display text-5xl leading-none">{v}</dd>
                  <dt className="mt-3 text-xs uppercase tracking-wide text-muted-foreground">{l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Where we work */}
        <section className="band shade-1 container py-24 lg:py-32">
          <p className="eyebrow mb-4">Where we work</p>
          <h2 className="max-w-2xl text-balance text-4xl leading-tight sm:text-5xl">
            Smart home installation across Central Luzon.
          </h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-3">
            {areas.map((a) => (
              <Link key={a.name} href={a.href} className="group bg-background p-8 transition-colors hover:bg-card">
                <p className="font-display text-5xl leading-none">{a.name}</p>
                <p className="mt-4 text-sm text-muted-foreground">{a.note}</p>
                <p className="mt-6 inline-flex items-center gap-1 text-sm underline-offset-4 group-hover:underline">
                  See {a.name} <ArrowUpRight className="h-4 w-4" />
                </p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Somewhere else in Luzon? Message us first and we will tell you honestly if we can help. Building a home?{" "}
            <Link href="/for-builders" className="text-foreground underline underline-offset-4">Talk to us before the walls close</Link>.
          </p>
        </section>

        {/* Builder CTA */}
        <section className="band shade-3 container py-24 lg:py-32">
          <div className="relative overflow-hidden rounded-xl border border-primary/30 bg-primary/10 px-8 py-16 text-foreground sm:px-14 lg:py-24">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/25 blur-3xl"
            />
            <p className="eyebrow relative mb-5 !text-foreground/60">Plan by room</p>
            <h2 className="relative max-w-2xl text-balance text-5xl leading-[1.02] sm:text-6xl">
              Tell us what you want, <span className="italic text-primary-ink">room by room.</span>
            </h2>
            <p className="relative mt-6 max-w-lg text-lg text-foreground/70">
              Choose a service, pick a room, count the lights, locks, cameras or sensors. Send it to us when
              it looks right.
            </p>
            <Button
              asChild
              size="lg"
              className="relative mt-10 h-12 rounded-full bg-primary px-7 text-primary-foreground hover:bg-primary/90"
            >
              <Link href="/services">
                Start planning <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
