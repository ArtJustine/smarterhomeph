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

const path = "/services/lighting/smart-bulbs/exterior"
const title = "Outdoor Smart Bulbs: Can You Use Them Outside?"
const description =
  "Outdoor smart bulbs for gates, porches, carports and lanais. Which ratings survive Philippine rain and heat, and where each bulb goes. Installed in Pampanga, Tarlac and Bulacan."

export const metadata: Metadata = pageMeta(path, title, description)

const EMAIL = "info@smarterhomephilippines.com"
const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("Outdoor smart bulbs for my home")}&body=${encodeURIComponent(
  "Hi Smarter Home PH,\n\nI would like a quote for outdoor smart bulbs.\n\nName:\nLocation:\nAreas to light (gate, porch, carport, lanai, garden):\nAre the fixtures covered or exposed to rain:\n",
)}`

const sections = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "use-cases", label: "Use cases" },
  { id: "ratings", label: "Ratings" },
  { id: "placement", label: "Placement" },
  { id: "good-to-know", label: "Good to know" },
  { id: "faq", label: "FAQ" },
]

const useCases = [
  {
    title: "On at sunset, every day",
    body: "The bulbs follow sunset time, not a fixed clock. They come on around 6:30 in June and 5:30 in December without anyone touching a switch.",
  },
  {
    title: "Lit driveway when you get home",
    body: "Pull up at the gate at 11 pm and the carport and path are already bright. No walking in from the car in the dark.",
  },
  {
    title: "Looks lived in while you travel",
    body: "Going to the province for the holidays? Lights switch on and off at slightly different times each night, so the house never looks empty.",
  },
  {
    title: "Full brightness on a trigger",
    body: "Pair the bulbs with a motion sensor or camera. When something moves near the gate at 2 am, the outside floods with light.",
  },
  {
    title: "Lanai mode for guests",
    body: "One tap turns the lanai and garden warm and low for a weekend inuman or a birthday. Another tap brings it back to normal.",
  },
  {
    title: "Off at sunrise, no wasted power",
    body: "Porch lights left on all day are a common electric bill leak. Smart bulbs turn off on their own once it is light outside.",
  },
]

const advantages = [
  "No more walking out to the gate at night to flip a switch, or forgetting the lights on until noon.",
  "The house looks occupied even when nobody is home, which is one of the simplest ways to discourage break-ins.",
  "You can check and change every outside light from your phone, from anywhere.",
  "It works with the fixtures you already have. No new posts, no new wiring, no hacking into the wall.",
  "Brightness and color change for the job: bright and clean for security, warm and soft for guests.",
]

const ratings = [
  {
    term: "Indoor only",
    meaning: "Not built for moisture. Fine inside a sealed, waterproof fixture, but the humidity outside a Philippine house will shorten its life.",
  },
  {
    term: "Damp rated",
    meaning: "Handles humidity and condensation, but not direct rain. Good for covered porches, carports and lanais with a roof over them.",
  },
  {
    term: "Wet rated",
    meaning: "Built to take direct rain. This is what you want for gate posts, exposed wall lights and anything the habagat can reach.",
  },
  {
    term: "IP44",
    meaning: "Protected against splashing water. Suits sheltered spots near the edge of a roof.",
  },
  {
    term: "IP65 and up",
    meaning: "Sealed against dust and jets of water. Suits fully exposed fixtures and spots that catch sideways rain during storms.",
  },
]

const placement = [
  {
    title: "Gate and fence posts: the first thing people see",
    body: "These fixtures take the most rain and sun, so the bulb must be wet rated. Warm white looks welcoming from the street and still lights faces clearly at the gate.",
  },
  {
    title: "Front door and porch: the welcome light",
    body: "Usually covered, so a damp rated bulb is enough. Set it a little brighter than the gate light so the path pulls people toward the door.",
  },
  {
    title: "Carport and garage: the working light",
    body: "This is where you unload groceries and kids at night. Use a bright, cooler white flood bulb and link it to your arrival or a motion sensor.",
  },
  {
    title: "Lanai and patio: the hangout light",
    body: "Pick a dimmable bulb with warm tones and color options. Most nights it sits low. On parties and holidays you can go bright or add color.",
  },
  {
    title: "Side passages and back yard: the security light",
    body: "These are the dark spots nobody watches. Keep them on a low glow all night, then jump to full brightness when a sensor sees movement.",
  },
]

const colorGuide = [
  { when: "Gate and front door", setting: "Warm white, about 2700K to 3000K" },
  { when: "Carport and driveway", setting: "Neutral to cool white, 4000K to 5000K" },
  { when: "Lanai with guests", setting: "Very warm, 2200K to 2700K, dimmed to taste" },
  { when: "Late night security glow", setting: "Warm and low, 20 percent, full white on motion" },
]

const goodToKnow: { text: string; link?: { href: string; label: string; after: string } }[] = [
  {
    text: "Wi-Fi is the most common problem outside. Concrete walls and steel gates weaken the signal, and a bulb at the far end of the yard can drop off. We test the signal at every fixture before we install, and add a mesh point if needed.",
  },
  {
    text: "Enclosed outdoor fixtures get hot under the afternoon sun. Heat is what kills LED bulbs early, so we only use bulbs rated for enclosed fixtures in closed lanterns.",
  },
  {
    text: "Brownouts happen. Most smart bulbs come back on when power returns, and some let you choose what they do. We set this so your gate does not stay dark after an outage.",
  },
  {
    text: "Some cheap imported bulbs are made for 110V US power. Philippine homes run on 220V. We only install bulbs rated for local voltage.",
  },
  {
    text: "Bright cool light pulls in more bugs at night. Warmer settings near doors and the lanai help keep the gamugamo and moths away from where you sit.",
  },
  {
    text: "If your outdoor lights are wired to one switch inside, a ",
    link: { href: "/services/lighting/smart-switches", label: "smart switch", after: " can control them all at once and is sometimes cheaper than a bulb in every fixture." },
  },
]

const faqs = [
  {
    q: "Can I use a regular indoor smart bulb outside?",
    a: "Only inside a fully sealed, waterproof fixture, and even then the heat and humidity here will wear it out faster. For anything open to the air, use a bulb rated damp or wet. It costs a bit more and lasts much longer.",
  },
  {
    q: "What IP rating do I need for outdoor lights in the Philippines?",
    a: "For a covered porch or carport, IP44 is usually fine. For a gate post, garden or any wall light that gets hit by rain during storms, go for IP65 or higher.",
  },
  {
    q: "Will the Wi-Fi reach my gate?",
    a: "It depends on where your router is and how many walls are in the way. Many homes need a mesh node or outdoor access point to reach the gate reliably. We check this on the site visit before you buy anything.",
  },
  {
    q: "Will outdoor smart bulbs survive a typhoon?",
    a: "A wet rated bulb in a sound fixture handles heavy rain. The weak point is usually the fixture itself, like a cracked cover or a missing gasket. We check the fixtures and tell you if any need replacing first.",
  },
  {
    q: "Do outdoor smart bulbs raise the electric bill?",
    a: "Usually the opposite. LED smart bulbs use very little power, and since they turn off at sunrise on their own, you stop paying for porch lights left on all day.",
  },
  {
    q: "Can I control outdoor lights with Alexa, Google Home or Siri?",
    a: "Yes, as long as the bulb supports your platform. You can say \"turn on the gate light\" from the sofa, or add them to a goodnight or arriving home routine.",
  },
]

export default function ExteriorSmartBulbsPage() {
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
            { name: "Exterior", path },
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
              Exterior
            </li>
          </ol>
        </nav>

        <PageHeader
          eyebrow="Smart lighting"
          title={
            <>
              Outdoor smart bulbs, <span className="italic text-primary-ink">a house that lights itself.</span>
            </>
          }
          intro="Smart bulbs for the gate, porch, carport and lanai. They turn on at sunset, off at sunrise, and light up the yard when something moves."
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

        <section id="quick-answer" className="container scroll-mt-20 py-16 lg:py-20">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="eyebrow mb-4">Quick answer</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">Yes, smart bulbs work outside. The right ones do.</h2>
            </div>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Most smart bulbs on the market are made for indoor rooms. Put one in an open fixture by the gate and the rain, humidity and afternoon heat will finish it off in months.
              </p>
              <p>
                Outdoor smart bulbs are built for that. The trick is matching the bulb to the exact spot: a covered porch needs something different from a post that takes the full habagat. Below we cover what they do, how to read the ratings and where each bulb goes. For how we plan and install smart bulbs in general, see our{" "}
                <Link href="/services/lighting/smart-bulbs" className="text-foreground underline underline-offset-4">
                  smart bulbs guide
                </Link>
                , or our{" "}
                <Link href="/services/lighting/smart-bulbs/bedroom" className="text-foreground underline underline-offset-4">
                  bedroom smart bulbs page
                </Link>{" "}
                for inside the house.
              </p>
            </div>
          </div>
        </section>

        <section id="use-cases" className="scroll-mt-20 border-y bg-secondary/60">
          <div className="container py-20 lg:py-28">
            <p className="eyebrow mb-4">Use cases</p>
            <h2 className="mb-10 max-w-xl text-balance text-4xl leading-tight sm:text-5xl">
              What they do <span className="italic text-primary-ink">outside your home.</span>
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

        <section className="container py-20 lg:py-28">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="eyebrow mb-4">Why go smart outside</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">Safer nights, less hassle.</h2>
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

        <section id="ratings" className="container scroll-mt-20 border-t py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-4">Ratings</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">Read the box before you buy.</h2>
              <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
                Every outdoor bulb carries a location rating, an IP rating or both. This is what they mean in plain words.
              </p>
            </div>
            <div className="lg:col-span-8">
              <dl className="divide-y border-y">
                {ratings.map((r) => (
                  <div key={r.term} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-8">
                    <dt className="font-medium">{r.term}</dt>
                    <dd className="leading-relaxed text-muted-foreground">{r.meaning}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="placement" className="scroll-mt-20 border-y bg-secondary/60">
          <div className="container py-20 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="eyebrow mb-4">Placement</p>
                <h2 className="text-balance text-4xl leading-tight sm:text-5xl">Spot by spot, from the gate in.</h2>
                <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
                  Each outdoor area has a different job and takes a different beating from the weather. Plan the bulbs around both.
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
              <h3 className="text-2xl leading-tight">Light color by area</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Outside, the right color depends on the job. These are the settings we start with, then adjust to your house.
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
          </div>
        </section>

        <section id="good-to-know" className="container scroll-mt-20 py-20 lg:py-28">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="eyebrow mb-4">Good to know</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">What trips people up outside.</h2>
              <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
                Outdoor lighting has a few problems indoor lighting never runs into. Here is how we handle them.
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
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">Outdoor bulb questions.</h2>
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
              Ready to light up <span className="italic text-primary">the outside?</span>
            </h2>
            <p className="mt-4 max-w-lg text-foreground/70">
              Tell us which areas you want lit and we will send a written quote for Pampanga, Tarlac or Bulacan. We check every fixture and the Wi-Fi reach on site, then set the schedules before we leave.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={mailto}
                className="inline-flex h-12 items-center rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Get an outdoor lighting quote <ArrowRight className="ml-2 h-4 w-4" />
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
