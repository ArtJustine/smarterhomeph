import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Minus } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHeader } from "@/components/page-header"
import { JsonLd } from "@/components/json-ld"
import { TopicIconMark } from "@/components/service-topics/topic-icon"
import { pageMeta } from "@/lib/site"
import { BUSINESS_ID, abs, breadcrumb, graph, webPage } from "@/lib/schema"

const path = "/services/lighting/smart-bulbs/bedroom"
const title = "Smart Bulbs for Bedroom: Use Cases and Placement"
const description =
  "Smart bulbs bedroom guide: use cases, advantages and where to place each bulb. Planned and installed by Smarter Home PH in Pampanga, Tarlac and Bulacan."

export const metadata: Metadata = pageMeta(path, title, description)

const EMAIL = "info@smarterhomephilippines.com"
const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("Smart bulbs for my bedroom")}&body=${encodeURIComponent(
  "Hi Smarter Home PH,\n\nI would like a quote for smart bulbs in my bedroom.\n\nName:\nLocation:\nNumber of bedrooms:\nCeiling lights, bedside lamps or both:\n",
)}`

const sections = [
  { id: "use-cases", label: "Use cases" },
  { id: "advantages", label: "Advantages" },
  { id: "placement", label: "Placement" },
  { id: "good-to-know", label: "Good to know" },
  { id: "faq", label: "FAQ" },
]

const useCases = [
  {
    title: "Wake up gently",
    body: "The light fades up over 10 to 15 minutes before your alarm. You wake to a slow sunrise instead of a sudden switch.",
  },
  {
    title: "Wind down at night",
    body: "At a set hour the room shifts to a warm, low light. It is a quiet cue that the day is done.",
  },
  {
    title: "Reading in bed",
    body: "A bedside bulb at a comfortable brightness, while the ceiling light stays off. Your partner can sleep next to you.",
  },
  {
    title: "Midnight trips",
    body: "A very dim, warm light so you can find the bathroom without waking up fully. With a motion sensor it comes on by itself.",
  },
  {
    title: "Movie or tablet time",
    body: "One scene dims the room and keeps a soft glow behind you. No hunting for switches in the dark.",
  },
  {
    title: "One command to sleep",
    body: "Say goodnight to Alexa, Google Home or Siri and every bedroom light turns off, even the ones across the room.",
  },
]

const advantages = [
  "Control every light from the bed, from your phone or by voice. No more getting up to switch off the ceiling light.",
  "Set the mood for the hour. Bright and cool in the morning, warm and soft at night.",
  "No rewiring. You swap the bulb and keep your fixtures, so it works in rented rooms and finished houses.",
  "Each side of the bed can have its own lamp, brightness and schedule.",
  "LED smart bulbs use little power, and dimming uses even less.",
]

const placement = [
  {
    title: "Ceiling fixture: the base layer",
    body: "Use dimmable bulbs here, and use the same model in every socket so the color matches. This light is for getting dressed and cleaning, not for lying in bed. Most evenings it stays low or off.",
  },
  {
    title: "Bedside lamps: the reading layer",
    body: "Put a bulb in each lamp, with a shade over it. The bulb should sit below eye level when you are sitting up in bed, so you never look straight at it.",
  },
  {
    title: "Corner or floor lamp: the soft layer",
    body: "Point the light at a wall or the ceiling so it bounces back softly. This fills the corners and makes the room look bigger and calmer.",
  },
  {
    title: "Behind the headboard or TV: the accent layer",
    body: "A light strip here adds a gentle glow that makes a bedroom feel finished. We use a strip for this, since a bulb would show.",
  },
  {
    title: "Wardrobe and dressing area",
    body: "A bulb or strip with a motion sensor lights up when you open the door. You can see your clothes without turning on the whole room.",
  },
]

const colorGuide = [
  { when: "Morning wake up", setting: "Cool white, around 4000K, rising slowly" },
  { when: "Evening wind down", setting: "Warm white, 2200K to 2700K, dimmed" },
  { when: "Reading in bed", setting: "Warm white, about 2700K to 3000K" },
  { when: "Night trips", setting: "Very warm and very dim, 10 percent or less" },
]

const goodToKnow: { text: string; link?: { href: string; label: string; after: string } }[] = [
  {
    text: "A smart bulb needs power at all times. If someone flips the wall switch off, it cannot respond to your phone or voice. For a bedroom with a ceiling fixture, a ",
    link: { href: "/services/lighting/smart-switches", label: "smart switch", after: " is often the better fix." },
  },
  { text: "Check the bulb base before you buy. Most fixtures here take E27, and spotlights often use GU10. We check on site." },
  { text: "Enclosed ceiling fixtures trap heat, and heat shortens LED life. We pick bulbs rated for enclosed fixtures." },
  { text: "Mixing brands can give slightly different whites. We keep each room on one brand so the light matches." },
]

const faqs = [
  {
    q: "How many smart bulbs does a bedroom need?",
    a: "Most bedrooms need two to four. One or more in the ceiling fixture, one in each bedside lamp. Bigger rooms with a corner lamp or a wardrobe light may need a few more. Tell us the room size and we will count it with you.",
  },
  {
    q: "What color of light is best for a bedroom?",
    a: "Warm white, around 2700K or lower, for the evening and for reading. Cool light is fine in the morning. Bright cool light late at night can make it harder to wind down, so we keep your bedtime scenes warm and low.",
  },
  {
    q: "Can I still use the wall switch?",
    a: "Yes, but if it is switched off the bulb has no power and loses its smart features. We can fit a switch cover so it stays on, or use a smart switch for the ceiling light instead.",
  },
  {
    q: "Do smart bulbs work with Alexa, Google Home and Apple Home?",
    a: "Most do, but not all. We choose bulbs that work with the platform you use, and we can set up more than one.",
  },
  {
    q: "Will it work if the internet goes down?",
    a: "Bulbs paired to a local hub keep working with local schedules and scenes. Voice assistants and control from outside the house need internet.",
  },
]

export default function BedroomSmartBulbsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <JsonLd
        data={graph(
          webPage({ path, name: title, description }),
          {
            "@type": "Service",
            "@id": `${abs(path)}#service`,
            name: title,
            description,
            url: abs(path),
            provider: { "@id": BUSINESS_ID },
            areaServed: ["Pampanga", "Tarlac", "Bulacan"].map((n) => ({ "@type": "AdministrativeArea", name: `${n}, Philippines` })),
          },
          {
            "@type": "FAQPage",
            "@id": `${abs(path)}#faq`,
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
          breadcrumb([
            { name: "Services", path: "/services" },
            { name: "Smart lighting", path: "/services/lighting" },
            { name: "Smart bulbs", path: "/services/lighting/smart-bulbs" },
            { name: "Bedroom", path },
          ]),
        )}
      />

      <main className="flex-1">
        <nav aria-label="Breadcrumb" className="container pt-6">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            <li>
              <Link href="/services" className="hover:text-foreground">
                Services
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/services/lighting" className="hover:text-foreground">
                Smart lighting
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/services/lighting/smart-bulbs" className="hover:text-foreground">
                Smart bulbs
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              Bedroom
            </li>
          </ol>
        </nav>

        <PageHeader
          eyebrow="Smart lighting"
          title={
            <>
              Smart bulbs for the bedroom, <span className="italic text-primary-ink">light that fits the hour.</span>
            </>
          }
          intro="Smart bulbs in the bedroom let you wake up gently, wind down in warm light and find the bathroom at night without the glare."
        >
          <span className="mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <TopicIconMark name="bulb" className="h-6 w-6" />
          </span>
        </PageHeader>

        <nav aria-label="On this page" className="border-b">
          <ul className="container flex gap-2 overflow-x-auto py-4">
            {sections.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  className="inline-block rounded-full border px-4 py-2 text-sm transition-colors hover:border-foreground/40 hover:bg-card"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section className="container py-16 lg:py-20">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="eyebrow mb-4">Why the bedroom</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">The room where light matters most.</h2>
            </div>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                You spend a third of your life in the bedroom, and light decides how you wake up and how you fall asleep. A single bright ceiling light does neither job well.
              </p>
              <p>
                With smart bulbs you can set up several light levels in one room and switch between them in a tap. This page covers what smart bulbs do in a bedroom and where to place them. For the full picture of how we plan and install them, read our{" "}
                <Link href="/services/lighting/smart-bulbs" className="text-foreground underline underline-offset-4">
                  smart bulbs guide
                </Link>
                . Lighting the gate, porch or lanai too? See our{" "}
                <Link href="/services/lighting/smart-bulbs/exterior" className="text-foreground underline underline-offset-4">
                  outdoor smart bulbs page
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section id="use-cases" className="scroll-mt-20 border-y bg-secondary/60">
          <div className="container py-20 lg:py-28">
            <p className="eyebrow mb-4">Use cases</p>
            <h2 className="mb-10 max-w-xl text-balance text-4xl leading-tight sm:text-5xl">
              What smart bulbs do <span className="italic text-primary-ink">in a bedroom.</span>
            </h2>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {useCases.map((u, i) => (
                <li key={u.title} className="panel p-6">
                  <span className="font-mono text-sm text-primary-ink">0{i + 1}</span>
                  <h3 className="mt-6 text-2xl leading-tight">{u.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{u.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="advantages" className="container scroll-mt-20 py-20 lg:py-28">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="eyebrow mb-4">Advantages</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">Why people choose them for the bedroom.</h2>
            </div>
            <ul className="space-y-4">
              {advantages.map((a) => (
                <li key={a} className="flex gap-3 text-lg leading-snug">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <ArrowRight className="h-3 w-3" />
                  </span>
                  <span className="text-muted-foreground">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="placement" className="container scroll-mt-20 border-t py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-4">Placement</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">Where to put the bulbs.</h2>
              <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
                Good bedroom lighting has layers. Think of it as three or four soft sources, not one bright one.
              </p>
            </div>
            <ol className="lg:col-span-8">
              {placement.map((p, i) => (
                <li
                  key={p.title}
                  className="grid gap-3 border-t py-7 first:border-t-0 first:pt-0 sm:grid-cols-[4rem_1fr_1.3fr] sm:gap-8"
                >
                  <span className="font-mono text-sm text-primary-ink">0{i + 1}</span>
                  <h3 className="text-2xl leading-tight">{p.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{p.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-16 rounded-lg border bg-card p-6 sm:p-8">
            <h3 className="text-2xl leading-tight">A simple color guide</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Smart bulbs let you change color temperature through the day. These are the settings we usually start with.
            </p>
            <dl className="mt-6 divide-y border-y">
              {colorGuide.map((c) => (
                <div key={c.when} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-8">
                  <dt className="font-medium">{c.when}</dt>
                  <dd className="text-muted-foreground">{c.setting}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="good-to-know" className="container scroll-mt-20 border-t py-20 lg:py-28">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="eyebrow mb-4">Good to know</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">The honest bits.</h2>
              <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
                A few things worth checking before you buy, so nothing surprises you after.
              </p>
            </div>
            <ul className="space-y-4">
              {goodToKnow.map((g) => (
                <li key={g.text} className="flex gap-3 text-lg leading-snug">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-background text-muted-foreground ring-1 ring-border">
                    <Minus className="h-3 w-3" />
                  </span>
                  <span className="text-muted-foreground">
                    {g.text}
                    {g.link && (
                      <>
                        <Link href={g.link.href} className="text-foreground underline underline-offset-4">
                          {g.link.label}
                        </Link>
                        {g.link.after}
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className="container scroll-mt-20 border-t py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-4">FAQ</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">Common questions.</h2>
            </div>
            <div className="lg:col-span-8">
              <div className="w-full divide-y border-y">
                {faqs.map((f) => (
                  <div key={f.q} className="py-6">
                    <h3 className="text-left text-lg">{f.q}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container pb-24 lg:pb-32">
          <div className="rounded-xl border border-primary/30 bg-primary/10 px-8 py-14 text-foreground sm:px-14">
            <h2 className="max-w-xl text-balance text-4xl leading-tight sm:text-5xl">
              Want smart bulbs <span className="italic text-primary">in your bedroom?</span>
            </h2>
            <p className="mt-4 max-w-lg text-foreground/70">
              Tell us about your room and we will send a written quote for Pampanga, Tarlac or Bulacan. We choose the bulbs, set the scenes and test everything before we leave.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={mailto}
                className="inline-flex h-12 items-center rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Get a bedroom quote <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a href={`mailto:${EMAIL}`} className="px-5 text-sm text-foreground/70 underline underline-offset-4 hover:text-foreground">
                {EMAIL}
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
