import type { Metadata } from "next"
import { pageMeta } from "@/lib/site"
import { JsonLd } from "@/components/json-ld"
import { breadcrumb, graph, webPage } from "@/lib/schema"

const path = "/case-studies/mabalacat-home"
const title = "Case Study: A Smart Home in Mabalacat City, Pampanga"
const description =
  "Our first project: a lived-in home in Mabalacat City with Alexa, Apple Home and Google Home, 59 active automations and motorized curtains. What runs, what it does day to day, and what builders can learn from it."

export const metadata: Metadata = pageMeta(path, title, description)

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={graph(
          webPage({ type: "WebPage", path, name: title, description }),
          breadcrumb([
            { name: "Case studies", path },
            { name: "Mabalacat home", path },
          ]),
        )}
      />
      {children}
    </>
  )
}
