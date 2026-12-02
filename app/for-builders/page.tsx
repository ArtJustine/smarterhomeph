import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

const reasons = [
  { title: "Walls only close once", body: "A missed neutral wire or LAN point can mean chipping, repainting and an unhappy buyer. We catch these while the walls are still open." },
  { title: "Smart devices need a plan", body: "Cameras, smart locks, aircon control and WiFi that reaches upstairs all work better when the wiring and network are planned early." },
  { title: "Your team has enough to do", body: "We handle device planning, the network, setup and the homeowner’s questions about the system, so your crew can stay on the build." },
]

const offers = [
  { title: "A stronger selling point", body: "Offer buyers a home that is ready for smart living, not just newly built." },
  { title: "An extra upgrade to sell", body: "Add a fixed smart home package per house type. Your buyer sees a clear option and we handle the details." },
  { title: "Fewer callbacks", body: "Wiring, network points and device spots are planned before turnover, so devices go in cleanly later." },
  { title: "A cleaner handover", body: "We install, set up and walk your buyer through how everything works." },
  { title: "Your crew stays your crew", body: "Your electrician still does the wiring. We give them a marked-up plan of what to run and where." },
  { title: "One point of contact", body: "One team plans, installs and supports it. No chasing three suppliers." },
]

const checklist = [
  { title: "Neutral wire at every switch box", body: "Many smart switches need a neutral wire. Pulling it now costs almost nothing. Adding it later means opening walls." },
  { title: "Conduit to the gate and the carport", body: "A spare conduit to the gate, carport and garden allows a doorbell, cameras and outdoor lights without surface cables." },
  { title: "LAN points where WiFi is weakest", body: "A cable to the living room, the upstairs hall and the outside corners lets us hang mesh nodes and cameras on a wired network." },
  { title: "A clean spot for the network gear", body: "A small shelf with a power outlet, ventilation and an entry for the provider's fiber. It keeps the router and hub tidy." },
  { title: "Power at curtain tracks and the TV wall", body: "Motorized curtains and a wall mounted TV need an outlet in the right place. It is easy to plan and awkward to retrofit." },
  { title: "Water tank and pump location", body: "A dry spot with power and WiFi reach near the pump and tank allows scheduled filling, leak sensors and a controller." },
]

const steps = [
  { title: "Send the plan or invite us to the site", body: "A floor plan, a house type or a walk through of a unit that is still open is enough to start." },
  { title: "We send a pre-wiring plan", body: "You get a marked-up plan and a short list for your electrician: what to run, where and how many." },
  { title: "Your crew roughs it in", body: "Your electrician does the wiring as part of the build. We answer questions and can visit before the walls close." },
  { title: "We install and hand over", body: "When the house is finished, we install the devices, set up the network and show the homeowner how it works." },
]

const faqs = [
  { q: "Do you replace our electrician?", a: "No. Your electrician does the wiring. We give them a clear plan of what to rough in, and we handle the smart devices, the network and the setup after finishing." },
  { q: "What does it cost the builder?", a: "Pre-wiring plans for a house type are a conversation. Send us a plan and we tell you what is involved before anything is agreed." },
  { q: "Which areas do you cover?", a: "Pampanga, Tarlac and Bulacan, starting from Mabalacat. We confirm coverage when you send the project location." },
  { q: "Can you offer this as a package to our buyers?", a: "Yes. Some builders offer a smart home option per house type. We can price a fixed package so your buyers see a clear option and you do not manage the details." },
  { q: "What if the house is already built?", a: "Then we plan around what is there. Many devices need no new wiring, and we tell you honestly where a retrofit costs more." },
]

export default function ForBuildersPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          eyebrow="For builders and contractors"
          title={
            <>
              Build homes that are <span className="italic text-primary-ink">ready for smart living.</span>
            </>
          }
          intro="For builders, contractors and architects in Central Luzon. We plan the wiring and network, your electrician roughs it in, and we install after you finish."
        >
          <Button asChild size="lg" className="mt-6 h-12 rounded-full px-7">
            <Link href="/contact">
              Send a floor plan <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </PageHeader>

        {/* Why you need us */}
        <section className="border-b bg-secondary/60">
          <div className="container py-20 lg:py-28">
            <p className="eyebrow mb-4">Why you need us</p>
            <h2 className="mb-12 max-w-2xl text-balance text-4xl leading-tight sm:text-5xl">The expensive mistakes happen before anyone buys a device.</h2>
            <ul className="grid gap-px overflow-hidden rounded-lg border bg-border lg:grid-cols-3">
              {reasons.map((r) => (
                <li key={r.title} className="bg-background p-7">
                  <h3 className="text-3xl leading-tight">{r.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{r.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What's in it for you */}
        <section className="container pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-4">What’s in it for you</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">More to sell, less to fix.</h2>
            </div>
            <ul className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:col-span-8">
              {offers.map((o) => (
                <li key={o.title} className="bg-background p-7">
                  <h3 className="text-3xl leading-tight">{o.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{o.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Checklist */}
        <section className="border-y bg-secondary/60">
          <div className="container py-20 lg:py-28">
            <p className="eyebrow mb-4">The pre-wiring checklist</p>
            <h2 className="mb-12 max-w-2xl text-balance text-4xl leading-tight sm:text-5xl">Six things to rough in while the walls are open.</h2>
            <ol className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {checklist.map((c, i) => (
                <li key={c.title} className="bg-background p-7">
                  <span className="font-mono text-sm text-primary-ink">0{i + 1}</span>
                  <h3 className="mt-6 text-3xl leading-tight">{c.title}</h3>
                  <p className="mt-3 text-muted-foreground">{c.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              This is a starting list. The right wiring depends on the house type and the devices, so we confirm it against your plan.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="container py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-4">How we work together</p>
              <h2 className="text-balance text-4xl leading-tight sm:text-5xl">Four steps, one handover.</h2>
            </div>
            <ol className="lg:col-span-8">
              {steps.map((s, i) => (
                <li key={s.title} className="grid gap-3 border-t py-7 first:border-t-0 first:pt-0 sm:grid-cols-[4rem_1fr_1.3fr] sm:gap-8">
                  <span className="font-mono text-sm text-primary-ink">0{i + 1}</span>
                  <h3 className="text-3xl leading-tight">{s.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="container pb-20 lg:pb-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-4">Builder questions</p>
              <h2 className="text-4xl leading-tight sm:text-5xl">Quick answers.</h2>
            </div>
            <div className="lg:col-span-8">
              <div className="w-full divide-y border-y">
        {faqs.map((f) => (
          <div key={f.q} className="py-6">
            <h3 className="text-left font-display text-2xl font-normal">{f.q}</h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">{f.a}</p>
          </div>
        ))}
      </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container pb-24 lg:pb-32">
          <div className="relative overflow-hidden rounded-xl border border-primary/30 bg-primary/10 px-8 py-16 text-foreground sm:px-14 lg:py-20">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
            <h2 className="relative max-w-2xl text-balance text-4xl leading-[1.05] sm:text-6xl">
              Building something now? <span className="italic text-primary">Plan it before the walls close.</span>
            </h2>
            <p className="relative mt-5 max-w-lg text-lg text-foreground/70">
              Send a floor plan or the project location. We reply with a short pre-wiring plan and what it involves. No hard sell.
            </p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full bg-primary px-7 text-primary-foreground hover:bg-primary/90">
                <Link href="/contact">
                  Send a project <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="h-12 rounded-full px-5 text-foreground hover:bg-foreground/10 hover:text-foreground">
                <Link href="/services">See our services</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
