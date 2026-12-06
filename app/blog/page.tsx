import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHeader } from "@/components/page-header"
import { JsonLd } from "@/components/json-ld"
import { blogPath } from "@/lib/blog-seo"
import { CHIYU_POSTS } from "@/content/chiyu-posts"
import { abs, breadcrumb, graph, webPage } from "@/lib/schema"

const blogPosts = [
  {
    id: 9,
    title: "Does CCTV Stop Burglars in the Philippines? What Worked in Our Neighborhood",
    excerpt: "In ten years, 24 of the 28 burglarized homes on our street had CCTV. Why cameras alone fall short, and the motion sensors and lighting that worked instead.",
    date: "December 1, 2026",
    author: "Art Gonzales",
    category: "Security",
  },
  {
    id: 8,
    title: "How to Cut Your Aircon Electricity Bill in the Philippines With a Smart Home",
    excerpt: "Five simple automations that stop aircon waste, what each one needs, and what a smart home can't fix.",
    date: "November 28, 2026",
    author: "Art Gonzales",
    category: "Energy",
  },
  {
    id: 7,
    title: "How to Start a Smart Home in the Philippines",
    excerpt: "What you need on day one and the Philippine details to check before you order: voltage, 2.4GHz wifi and brownouts.",
    date: "November 11, 2026",
    author: "Art Gonzales",
    category: "Getting started",
  },
  {
    id: 1,
    title: "Smart Home Devices in the Philippines: 10 to Buy First (With Prices)",
    excerpt: "Ten devices that make a daily difference, what each one does, and the voltage, wifi and brownout checks to make before you order.",
    date: "March 20, 2025",
    updated: "December 6, 2026",
    author: "Art Gonzales",
    category: "Devices",
  },
  {
    id: 2,
    title: "Smart Home Security in the Philippines: How to Set It Up on a Budget",
    excerpt: "What to buy first, what it costs, and how to avoid monthly fees, with the brownout and privacy details most guides skip.",
    date: "March 15, 2025",
    author: "Art Gonzales",
    category: "Security",
  },
  {
    id: 3,
    title: "Smart Home Voice Assistants: Where Alexa and Google Assistant Are Heading",
    excerpt: "Explore how voice assistant technology is evolving and what it means for the future of home automation.",
    date: "March 10, 2025",
    author: "Art Gonzales",
    category: "Intelligence",
  },
  {
    id: 4,
    title: "Smart Home Energy Saving: How Automation Cuts Your Power Bill",
    excerpt: "Discover how smart thermostats, lighting, and appliances can help reduce your energy consumption.",
    date: "March 5, 2025",
    author: "Art Gonzales",
    category: "Efficiency",
  },
  {
    id: 5,
    title: "Smart Home Integration in the Philippines: Make Your Devices Work Together",
    excerpt: "Smart home integration in the Philippines explained: how it works, the best system for your home, examples, pros and cons, and what to check first.",
    date: "February 28, 2025",
    author: "Art Gonzales",
    category: "Ecosystems",
  },
  {
    id: 6,
    title: "Smart Home for Elderly Parents: 7 Upgrades for Safer Aging in Place",
    excerpt: "Seven small upgrades that make a parent's home safer, plus the privacy and brownout details most guides skip.",
    date: "February 23, 2025",
    author: "Art Gonzales",
    category: "Accessibility",
  },
]

const chiyuListing = CHIYU_POSTS.map((p) => ({
  href: `/blog/${p.slug}`,
  title: p.title,
  excerpt: p.excerpt,
  date: p.date,
  author: p.author,
  category: p.category,
}))

type Listing = { href: string; title: string; excerpt: string; date: string; updated?: string; author: string; category: string }

const listing: Listing[] = [
  ...chiyuListing,
  ...blogPosts.map((p) => ({ ...p, href: blogPath(p.id) })),
]

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <JsonLd
          data={graph(
            webPage({
              type: "Blog",
              path: "/blog",
              name: "Smart Home Guides and Tips",
              description:
                "Practical guides on smart lighting, security, climate control and getting devices from different brands to work together.",
            }),
            breadcrumb([{ name: "Blog", path: "/blog" }]),
            {
              "@type": "ItemList",
              itemListElement: listing.map((post, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: abs(post.href),
                name: post.title,
              })),
            },
          )}
        />
        <PageHeader
          eyebrow="Journal"
          title={
            <>
              Smart home guides and <span className="italic text-primary-ink">tips.</span>
            </>
          }
          intro="Guides on lighting, security, climate and keeping it all talking to each other."
        />

        <section className="container pt-12 pb-24 lg:pt-20 lg:pb-32">
          <ul className="border-b">
            {listing.map((post) => (
              <li key={post.href} className="border-t">
                <Link
                  href={post.href}
                  className="group grid gap-3 py-8 transition-colors hover:bg-card md:grid-cols-[11rem_1fr_auto] md:gap-10 md:px-2"
                >
                  <div className="eyebrow flex gap-3 md:block md:space-y-2">
                    <p>{post.date}</p>
                    {post.updated && <p>Updated {post.updated}</p>}
                    <p className="text-primary-ink">{post.category}</p>
                  </div>
                  <div>
                    <h2 className="max-w-2xl text-3xl leading-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl">
                      {post.title}
                    </h2>
                    <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{post.excerpt}</p>
                    <p className="eyebrow mt-4">By {post.author}</p>
                  </div>
                  <ArrowUpRight className="hidden h-6 w-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary-ink md:block" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
