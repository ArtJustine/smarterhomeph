// One target keyword per blog post. The same keyword goes in the URL slug, title (H1),
// meta description and the first sentence of the article.
export const blogSeo: Record<number, { slug: string; keyword: string; title: string; description: string }> = {
  1: {
    slug: "smart-home-devices-philippines",
    keyword: "smart home devices philippines",
    title: "Smart Home Devices in the Philippines: 10 to Buy First (With Prices)",
    description:
      "Ten smart home devices in the Philippines in the order to buy them, with rough peso prices and the voltage, 2.4GHz wifi and brownout checks.",
  },
  2: {
    slug: "smart-home-security-philippines",
    keyword: "smart home security philippines",
    title: "Smart Home Security in the Philippines: How to Set It Up on a Budget",
    description:
      "Smart home security in the Philippines without monthly fees: what to buy first, what it costs in pesos, local vs cloud storage and brownout backup.",
  },
  3: {
    slug: "smart-home-voice-assistant",
    keyword: "smart home voice assistant",
    title: "Smart Home Voice Assistant in the Philippines: Alexa, Google Home and Siri AI Compared",
    description:
      "Which smart home voice assistant works in the Philippines today? Alexa, Google Home and Siri AI checked, including what Alexa+ and Gemini for Home still lack here.",
  },
  4: {
    slug: "smart-home-energy-saving",
    keyword: "smart home energy saving",
    title: "Smart Home Energy Saving: How Automation Cuts Your Power Bill",
    description:
      "Smart home energy saving with smart plugs, thermostats and lighting automation. Practical ways to reduce energy use at home without losing comfort.",
  },
  5: {
    slug: "smart-home-integration",
    keyword: "smart home integration",
    title: "Smart Home Integration in the Philippines: Make Your Devices Work Together",
    description:
      "Smart home integration in the Philippines explained: how it works, the best system for your home, examples, pros and cons, and what to check first.",
  },
  6: {
    slug: "smart-home-for-elderly",
    keyword: "smart home for elderly",
    title: "Smart Home for Elderly Parents: 7 Upgrades for Safer Aging in Place",
    description:
      "A smart home for elderly parents: seven practical upgrades for aging in place, plus privacy, brownout and wifi tips for Filipino families.",
  },
  7: {
    slug: "how-to-start-a-smart-home-philippines",
    keyword: "how to start a smart home philippines",
    title: "How to Start a Smart Home in the Philippines (and What to Buy First)",
    description:
      "How to start a smart home in the Philippines: what to buy first, what it costs, and the voltage, 2.4GHz wifi, brownout and installer details to check.",
  },
  8: {
    slug: "cut-aircon-electricity-bill-philippines",
    keyword: "aircon electricity bill philippines",
    title: "How to Cut Your Aircon Electricity Bill in the Philippines With a Smart Home",
    description:
      "Cut your aircon electricity bill in the Philippines with five smart home automations, from 25°C schedules to window sensors, plus brownout and wifi checks.",
  },
  9: {
    slug: "does-cctv-stop-burglars-philippines",
    keyword: "does cctv stop burglars philippines",
    title: "Does CCTV Stop Burglars in the Philippines? What Worked in Our Neighborhood",
    description:
      "Does CCTV stop burglars in the Philippines? In 10 years, 24 of 28 burglarized homes on our street had cameras. Here is what research says and what worked instead.",
  },
}

export const blogSlugToId = (slug: string): number | undefined =>
  Object.entries(blogSeo).find(([, v]) => v.slug === slug)?.[0] !== undefined
    ? Number(Object.entries(blogSeo).find(([, v]) => v.slug === slug)![0])
    : undefined

export const blogPath = (id: number) => `/blog/${blogSeo[id].slug}`
