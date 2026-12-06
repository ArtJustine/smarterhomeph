"use client"

import { use } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { toast } from "sonner"
import { blogSeo, blogSlugToId, blogPath } from "@/lib/blog-seo"
import { getChiyuPost } from "@/content/chiyu-posts"

const HTML_BODY =
  "space-y-6 [&_h2]:mt-14 [&_h2]:mb-4 [&_h2]:text-3xl sm:[&_h2]:text-4xl [&_h3]:mt-8 [&_h3]:mb-2 [&_h3]:text-2xl " +
  "[&_p]:leading-relaxed [&_p]:text-muted-foreground [&_p:first-child]:text-xl [&_p:first-child]:text-foreground " +
  "[&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-5 [&_ol]:pl-5 [&_ul]:space-y-3 [&_ol]:space-y-3 " +
  "[&_li]:leading-relaxed [&_li]:text-muted-foreground [&_strong]:text-foreground [&_a]:underline [&_a]:underline-offset-4"

// Structured blog articles content
const BLOG_POSTS_DETAIL: Record<number, {
  title: string
  subtitle: string
  date: string
  updated?: string
  author: string
  authorRole: string
  authorAvatar: string
  readTime: string
  category: string
  image: string
  content: React.ReactNode
}> = {
  1: {
    title: "Smart Home Devices in the Philippines: 10 to Buy First (With Prices)",
    subtitle: "Ten devices that make a daily difference, what each one does, and the Philippine checks to make before you order.",
    date: "March 20, 2025",
    updated: "December 6, 2026",
    author: "Art Gonzales",
    authorRole: "Smarter Home PH",
    authorAvatar: "",
    readTime: "6 min read",
    category: "Devices",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    content: (
      <>
        <p className="text-xl leading-relaxed text-foreground">
          The best smart home devices in the Philippines are the ones that change your day, not the ones with the most features. These ten are listed in the order most homes should buy them.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Most of these work over normal home wifi, though some sensors need a small hub. Prices are rough figures from Philippine listings checked up to December 2026, so confirm them before you order.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">The ten, in buying order</h2>
        <ol className="list-decimal space-y-4 pl-5 leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Smart plug.</strong> Schedule a fan, lamp or charger, or switch it off from your phone. Listings run about ₱490 to ₱690. Check the wattage rating first and skip it for aircon.
          </li>
          <li>
            <strong className="text-foreground">Smart bulb.</strong> Set a schedule, dim it, or change the colour. Basic wifi bulbs run from about ₱310 to ₱700. Check for 220 to 240V and your base type, usually E27.
          </li>
          <li>
            <strong className="text-foreground">Indoor wifi camera.</strong> Look in on a pet, a helper or a sleeping child. A good budget camera is about ₱1,500 to ₱3,000, and models with microSD recording save you monthly fees.
          </li>
          <li>
            <strong className="text-foreground">Video doorbell.</strong> See and talk to whoever is at the gate without leaving the sofa. Kits from known brands run about ₱4,000 to ₱6,000. Good for deliveries and for anyone who can't get to the door quickly.
          </li>
          <li>
            <strong className="text-foreground">Smart lock.</strong> Open with a PIN or fingerprint and stop worrying about lost keys. Prices range widely, from about ₱3,300 to ₱13,500 and up. Always keep a physical key as a backup.
          </li>
          <li>
            <strong className="text-foreground">Door and motion sensors.</strong> Small and cheap (a Tapo motion sensor is listed at about ₱630, plus the hub it needs), and they trigger other devices. A door opens at night and a light comes on, for example.
          </li>
          <li>
            <strong className="text-foreground">Aircon controller.</strong> Turn on your split-type aircon 20 minutes before you get home instead of leaving it running all day. Works with most remote-controlled units. A basic wifi infrared remote starts at about ₱500.
          </li>
          <li>
            <strong className="text-foreground">Smart speaker.</strong> An Echo Pop runs about ₱2,500 to ₱3,400. Voice control for the compatible devices on this list. "Turn off the lights" beats finding your phone. Pick the platform you'll stick with: <Link href="/alexa" className="underline underline-offset-4">Alexa</Link>, <Link href="/google-home" className="underline underline-offset-4">Google Home</Link> or <Link href="/apple-home" className="underline underline-offset-4">Apple Home</Link>.
          </li>
          <li>
            <strong className="text-foreground">Robot vacuum.</strong> Entry models start around ₱4,600. Set it to run while you're out. Works best in a mostly open floor plan with few cables on the floor.
          </li>
          <li>
            <strong className="text-foreground">Curtain motor.</strong> About ₱12,000 and up. Opens with the morning light and closes at night. Nice to have, not a first purchase.
          </li>
        </ol>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Check before you pay</h2>
        <p className="leading-relaxed text-muted-foreground">
          Look for 220 to 240V, 2.4GHz wifi support, your platform (or Matter) on the box, and a seller that accepts returns. The <Link href={blogPath(7)} className="underline underline-offset-4">starter guide</Link> explains these checks.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Which ones need an installer</h2>
        <p className="leading-relaxed text-muted-foreground">
          You can do plugs, bulbs, speakers, sensors and indoor cameras yourself. Call someone for the smart lock, the video doorbell, the aircon controller and the curtain motor. Getting them wrong costs more than the install.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Don't forget brownouts</h2>
        <p className="leading-relaxed text-muted-foreground">
          No power means no router, so put your modem and router on a small UPS. Our <Link href={blogPath(7)} className="underline underline-offset-4">starter guide</Link> covers brownout planning.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">What to skip at first</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Buying the whole list at once.</li>
          <li>Mixing five brands with five apps.</li>
          <li>Anything that needs its own hub when you only have two or three devices.</li>
        </ul>

        <p className="leading-relaxed text-muted-foreground">
          If you're in Pampanga, Tarlac or Bulacan and want help picking and installing, use our <Link href="/services" className="underline underline-offset-4">services page</Link> to send us a room by room list for a quote.
        </p>
      </>
    )
  },
  2: {
    title: "Smart Home Security in the Philippines: How to Set It Up on a Budget",
    subtitle: "What to buy first, what it costs, and how to avoid monthly fees, with the brownout and privacy details most guides skip.",
    date: "March 15, 2025",
    author: "Art Gonzales",
    authorRole: "Smarter Home PH",
    authorAvatar: "",
    readTime: "6 min read",
    category: "Security",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop",
    content: (
      <>
        <p className="text-xl leading-relaxed text-foreground">
          Smart home security in the Philippines can cover the main weak points of a home for a few thousand pesos. You don't need a monthly plan, and you don't need to wire anything.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          The trick is buying in the right order and picking devices that store footage on your own card.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Start with how someone gets in</h2>
        <p className="leading-relaxed text-muted-foreground">
          Walk around your home and list the entry points. For most houses it's:
        </p>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>The front door.</li>
          <li>The gate or carport.</li>
          <li>The back door or kitchen door.</li>
          <li>Ground floor windows.</li>
        </ul>
        <p className="leading-relaxed text-muted-foreground">
          Cover these first. Skip anything that doesn't point at one of them.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">What to buy, in order</h2>
        <ol className="list-decimal space-y-4 pl-5 leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">One camera with a microSD slot.</strong> Budget indoor cameras run about ₱1,500 to ₱3,000. Point it at the main entrance from inside. Add a microSD card so recordings stay with you and there's no monthly fee.
          </li>
          <li>
            <strong className="text-foreground">Door and window sensors.</strong> They're small, cheap and tell you the moment something opens. Put them on the front door, back door and one or two ground floor windows.
          </li>
          <li>
            <strong className="text-foreground">An outdoor camera for the gate or carport.</strong> Look for an outdoor rating (IP65) and person detection, so you're not alerted for every cat.
          </li>
          <li>
            <strong className="text-foreground">A smart lock.</strong> Use PIN codes, not keys, and remove a code when a helper leaves. Keep a physical key as a backup.
          </li>
          <li>
            <strong className="text-foreground">Smart bulbs or plugs for lights.</strong> Lights that turn on when something opens do more to scare someone off than a camera does.
          </li>
        </ol>
        <p className="leading-relaxed text-muted-foreground">
          Starter kits can save time. When it launched, a Cherry Mobile kit with a camera, door sensors and a smart bulb started at around ₱2,300. Check what's in the box and that the app is still supported.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Local storage or cloud?</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li><strong className="text-foreground">Local (microSD).</strong> No monthly fee. Footage stays on the card. If someone takes the camera, they take the footage too.</li>
          <li><strong className="text-foreground">Cloud.</strong> Footage is safe off-site, but expect a recurring cost.</li>
        </ul>
        <p className="leading-relaxed text-muted-foreground">
          On a budget, start local. Add cloud later only for the one camera that matters most.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Set up three alerts that matter</h2>
        <p className="leading-relaxed text-muted-foreground">
          More alerts means you'll start ignoring all of them. Start with these:
        </p>
        <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Front door opens after you've gone to bed: send a phone alert and turn on the lights.</li>
          <li>Person detected at the gate while you're away: send a phone alert with a clip.</li>
          <li>Back door opens when no one's home: send a phone alert.</li>
        </ol>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Plan for brownouts</h2>
        <p className="leading-relaxed text-muted-foreground">
          If the power goes out, the router goes out, and your phone alerts stop.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          A mini UPS for the modem and router costs under ₱1,000 and can keep a router on for roughly 1 to 2 hours, depending on the model. Cameras that record to a card keep their footage, but they stop recording when their own power is cut.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Lock down the devices themselves</h2>
        <p className="leading-relaxed text-muted-foreground">
          A camera is only secure if its account is.
        </p>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Use a unique password and turn on two-step login.</li>
          <li>Change the default wifi password on your router.</li>
          <li>Install firmware updates when the app asks.</li>
          <li>Never put cameras in bedrooms or bathrooms.</li>
          <li>Remove access for anyone who no longer needs it.</li>
        </ul>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Mistakes that waste money</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Buying four cameras and no door sensors.</li>
          <li>Pointing a camera at a window with strong sunlight.</li>
          <li>Skipping the microSD card.</li>
          <li>Leaving the camera in a spot your wifi barely reaches.</li>
        </ul>

        <p className="leading-relaxed text-muted-foreground">
          Not sure where to start? See our <Link href="/services/security" className="underline underline-offset-4">security services</Link>. In Pampanga, Tarlac or Bulacan, you can send us a list of your entry points on the <Link href="/services" className="underline underline-offset-4">services page</Link> and get a quote.
        </p>
      </>
    )
  },
  3: {
    title: "Smart Home Voice Assistant in the Philippines: Alexa, Google Home and Siri AI Compared",
    subtitle: "The AI versions of Alexa, Google Home and Siri are out in some countries. Here is which ones actually work in a Filipino home today.",
    date: "December 1, 2026",
    author: "Art Gonzales",
    authorRole: "Smarter Home PH",
    authorAvatar: "",
    readTime: "5 min read",
    category: "Intelligence",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?q=80&w=1200&auto=format&fit=crop",
    content: (
      <>
        <p className="text-xl leading-relaxed text-foreground">
          A smart home voice assistant in the Philippines is no longer one simple choice. I run Alexa, Google Home and Apple Home side by side in my own house, and all three companies now have a new AI version. They are launching in different countries at different speeds, so I checked what actually works here. Everything below was checked on December 1, 2026.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Alexa: the regular one works, Alexa+ is not here</h2>
        <p className="leading-relaxed text-muted-foreground">
          Regular Alexa in English works in the Philippines. Amazon has officially shipped Echo speakers here since 2021, with local news and radio stations. Alexa+, the AI version, is another story. Amazon's list has 13 countries so far, from the US and UK to India and Japan, and the Philippines is not one of them. Amazon says it will add more than 10 countries in 2027, but that is not a promise for us.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Google Home: Gemini for Home has not reached us</h2>
        <p className="leading-relaxed text-muted-foreground">
          Gemini for Home is Google's AI voice assistant for Nest speakers and displays. It replaces the older Google Assistant. Google's early access list has 25 countries today, including Singapore and Taiwan, and the Philippines is not on it. The new Google Home Speaker has no Philippine price or release date either. The full conversation mode, Gemini Live, also needs a paid Google Home Premium plan. So as far as Google's own list shows, Google speakers here are still on the older Assistant.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Siri AI: it works, but not on the home hardware</h2>
        <p className="leading-relaxed text-muted-foreground">
          This is the one I can test myself. Siri AI runs on my iPhone, my Mac and my iPad here in the Philippines, in English. It is not running on my HomePod or my Apple TV. Apple's support page lists Apple TV 4K on tvOS 27.2.1 as supported when a Siri AI iPhone is nearby, but it has not shown up on mine. It does not mention HomePod at all.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Apple's own display for it, the HomeView, went on sale on November 13 in eight countries. The Philippines was not one of them, and Apple has not announced a Philippine date. A few more limits to know. Siri AI needs an iPhone 15 Pro or newer. It is still in beta. Apple also says the server-side features have daily usage limits, and that more access may cost money later.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">So which one is working?</h2>
        <ul className="list-disc space-y-2 pl-6 leading-relaxed text-muted-foreground">
          <li><strong className="text-foreground">Siri AI</strong> is the only new AI assistant you can use in the Philippines today, on your iPhone, Mac or iPad.</li>
          <li><strong className="text-foreground">Alexa</strong> is the one that works on speakers in the room, but it is the regular version.</li>
          <li><strong className="text-foreground">Google Home</strong> also works as a regular assistant, with Gemini for Home still not open here.</li>
        </ul>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          The catch is that the AI one lives on your devices, and the always-listening one on the wall is still the old kind. For a hands-free home, that means Alexa or Google speakers for now.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">What I would do with this</h2>
        <p className="leading-relaxed text-muted-foreground">
          Do not build your home around one assistant. Each of the three will get its AI version here at a different time, and nobody can tell you the order. In my house, Home Assistant runs the logic locally, and Alexa, Apple Home and Google Home sit on top. When one gets its upgrade here, nothing needs to be rewired. You just start using it. Buy devices that work with all three, and the lights, curtains and locks follow you.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Want a home set up this way? Send us your rooms on the <Link href="/contact" className="underline underline-offset-4">contact page</Link> and we will plan it with you. You can also see it running in our <Link href="/case-studies/mabalacat-home" className="underline underline-offset-4">Mabalacat home case study</Link>.
        </p>
        <blockquote className="my-10 border-l-2 border-primary pl-6 font-display text-2xl italic leading-snug sm:text-3xl">
          "The best voice assistant for your home is the one that works in your country today."
        </blockquote>
      </>
    )
  },
  4: {
    title: "Smart Home Energy Saving: How Automation Cuts Your Power Bill",
    subtitle: "Discover how smart thermostats, lighting, and appliances can help reduce your energy consumption.",
    date: "March 5, 2025",
    author: "Art Gonzales",
    authorRole: "Smarter Home PH",
    authorAvatar: "",
    readTime: "7 min read",
    category: "Efficiency",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    content: (
      <>
        <p className="text-xl leading-relaxed text-foreground">
          Smart home energy saving is how more homeowners are fighting rising utility bills, by automating the waste away. Fortunately, smart home technology offers powerful tools to automate energy efficiency without sacrificing comfort.
        </p>
        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Automating Standby Power Cuts</h2>
        <p className="leading-relaxed text-muted-foreground">
          Many electronics (TVs, gaming consoles, chargers) draw energy even when turned off—a phenomenon known as "vampire load." By plugging these devices into smart plugs with built-in energy monitoring, you can automate schedules to completely cut off their power supply when you go to bed or leave for work.
        </p>
        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Sun-Tracking Window Coverings</h2>
        <p className="leading-relaxed text-muted-foreground">
          By integrating smart blinds with temperature sensors, your home can automatically close the shades during the hottest hours of the summer day, reducing the load on your air conditioning. In winter, they open up to let in free thermal heat from the sun.
        </p>
        <blockquote className="my-10 border-l-2 border-primary pl-6 font-display text-2xl italic leading-snug sm:text-3xl">
          "Sustainability doesn't require compromises. Automation enables energy efficiency to become a passive, background operation."
        </blockquote>
      </>
    )
  },
  5: {
    title: "Smart Home Integration in the Philippines: Make Your Devices Work Together",
    subtitle: "Smart home integration in the Philippines explained: how it works, the best system for your home, examples, pros and cons, and what to check first.",
    date: "February 28, 2025",
    author: "Art Gonzales",
    authorRole: "Smarter Home PH",
    authorAvatar: "",
    readTime: "5 min read",
    category: "Ecosystems",
    image: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?q=80&w=1200&auto=format&fit=crop",
    content: (
      <>
        <p className="text-xl leading-relaxed text-foreground">Smart home integration is what turns a pile of gadgets into one home that works together. Without it, you get one app for the lights, another for the cameras and a third for the aircon.</p>
        <p className="leading-relaxed text-muted-foreground">I'm a smart home enthusiast who uses Home Assistant, Google Home and Alexa, and I used to run a smart home YouTube channel. Here's how I'd explain it to a homeowner who wants it done properly and doesn't want to do it alone.</p>
        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">What is smart home integration?</h2>
        <p className="leading-relaxed text-muted-foreground">Smart home integration means connecting your devices so you can control them from one place and let them react to each other.</p>
        <p className="leading-relaxed text-muted-foreground">A door sensor that only sends an alert is a smart device. A door sensor that also turns on the hallway light at night is integration.</p>
        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">A simple smart home diagram</h2>
        <pre className="overflow-x-auto rounded-xl border p-5 text-xs leading-relaxed sm:text-sm">{"YOU: phone app, voice, wall switch\n              |\n     SMART HOME PLATFORM OR HUB\n   (runs your scenes and automations)\n              |\n      HOME NETWORK (WiFi, LAN)\n              |\n  --------------------------------\n  |         |         |          |\nLights   Security   Comfort   Appliances\nswitches  locks     aircon    plugs\nbulbs     cameras   curtains  robot vacuum\n          sensors   fans"}</pre>
        <p className="leading-relaxed text-muted-foreground">Some devices also use their own wireless signal, such as Zigbee or Thread, and need a compatible hub or border router.</p>
        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Can you give me some examples of smart home technology?</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li><strong className="text-foreground">Lighting:</strong> smart bulbs, smart wall switches and light strips.</li>
          <li><strong className="text-foreground">Security:</strong> smart locks, video doorbells, cameras, door and motion sensors.</li>
          <li><strong className="text-foreground">Comfort:</strong> aircon controllers, smart fan switches and motorized curtains.</li>
          <li><strong className="text-foreground">Safety:</strong> smoke, gas and water leak sensors.</li>
          <li><strong className="text-foreground">Appliances:</strong> smart plugs, energy monitoring plugs and robot vacuums.</li>
          <li><strong className="text-foreground">Control:</strong> voice speakers, wall panels, scene buttons and hubs.</li>
        </ul>
        <p className="leading-relaxed text-muted-foreground">The benefits of smart home devices show up when they're combined. One "goodnight" command can switch off the lights, close the curtains and lock the door, as long as each device works with your platform.</p>
        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">How can I turn my home into a smart home?</h2>
        <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li><strong className="text-foreground">List your daily moments.</strong> Leaving home, arriving at night, bedtime, being away on a trip.</li>
          <li><strong className="text-foreground">Check your WiFi.</strong> Test the bedrooms, the gate and the garden. Many smart devices only use the 2.4GHz band.</li>
          <li><strong className="text-foreground">Check your wiring.</strong> Many smart wall switches need a neutral wire in the switch box.</li>
          <li><strong className="text-foreground">Choose one platform</strong> before you buy more devices.</li>
          <li><strong className="text-foreground">Start with one room or one problem</strong>, then expand.</li>
          <li><strong className="text-foreground">Set up and test.</strong> Make sure everyone at home knows how to use it.</li>
        </ol>
        <p className="leading-relaxed text-muted-foreground">If you don't do DIY, an installer can handle steps two to six with you and your electrician.</p>
        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">What is the best integrated smart home system?</h2>
        <p className="leading-relaxed text-muted-foreground">There isn't one best system for every house. It depends on your phones, your devices and how much you want to customise.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-muted-foreground">
            <thead>
              <tr className="border-b"><th className="py-3 pr-4 font-medium text-foreground">Option</th><th className="py-3 pr-4 font-medium text-foreground">Worth a look if</th><th className="py-3 pr-4 font-medium text-foreground">Keep in mind</th></tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="py-3 pr-4 align-top">Apple Home</td><td className="py-3 pr-4 align-top">Your family uses iPhones</td><td className="py-3 pr-4 align-top">Remote control and automations need a home hub</td></tr>
              <tr className="border-b"><td className="py-3 pr-4 align-top">Google Home</td><td className="py-3 pr-4 align-top">You like Google's app and speakers</td><td className="py-3 pr-4 align-top">Newer AI features differ by country</td></tr>
              <tr className="border-b"><td className="py-3 pr-4 align-top">Amazon Alexa</td><td className="py-3 pr-4 align-top">You want voice control around the house</td><td className="py-3 pr-4 align-top">Newer AI features differ by country</td></tr>
              <tr className="border-b"><td className="py-3 pr-4 align-top">Home Assistant</td><td className="py-3 pr-4 align-top">You want deeper automation and local control</td><td className="py-3 pr-4 align-top">It takes more setup</td></tr>
            </tbody>
          </table>
        </div>
        <p className="leading-relaxed text-muted-foreground">Apple explains that <a href="https://support.apple.com/en-us/102557" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">a home hub</a>, such as a HomePod or Apple TV, is needed for remote control, automations and adding Matter accessories.</p>
        <p className="leading-relaxed text-muted-foreground">For a home that mixes brands, my pick is Home Assistant running underneath, with the assistant your family already likes on top. Home Assistant <a href="https://www.home-assistant.io/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">puts local control and privacy first</a>, and it <a href="https://www.home-assistant.io/faq/works-with-apple-google-alexa/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">works alongside Apple Home, Google Home and Alexa</a>. Some of those connections need extra setup, and some devices still depend on the cloud.</p>
        <p className="leading-relaxed text-muted-foreground">For voice control, read our <Link href="/blog/smart-home-voice-assistant" className="underline underline-offset-4">smart home voice assistant comparison for the Philippines</Link>.</p>
        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Which smart home app should you use?</h2>
        <p className="leading-relaxed text-muted-foreground">Pick the app that matches your platform: Apple's Home app, Google Home, Amazon Alexa or Home Assistant. Many brands also have their own app, which you may still need for setup and updates.</p>
        <p className="leading-relaxed text-muted-foreground">Look for the <a href="https://csa-iot.org/all-solutions/matter/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Matter</a> label too. It's a shared standard used across Apple Home, Google Home, Alexa, Samsung SmartThings and Home Assistant. It doesn't mean every feature works in every app, so check the exact model.</p>
        <p className="leading-relaxed text-muted-foreground">Older devices aren't automatically useless. A <Link href="/services/automation/smart-hubs" className="underline underline-offset-4">smart hub</Link> can often connect them, depending on the brand and the signal they use.</p>
        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Smart home advantages and disadvantages</h2>
        <h3 className="text-2xl mt-8 mb-3">Advantages of a smart home</h3>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>One place to control lights, locks, cameras and comfort.</li>
          <li>Routines that run on a schedule or a sensor.</li>
          <li>Checking on the house while you're away.</li>
          <li>Voice control for anyone who finds switches or phones hard to use.</li>
          <li>A better chance of catching things left switched on.</li>
        </ul>
        <h3 className="text-2xl mt-8 mb-3">Disadvantages of a smart home</h3>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>It costs more up front than ordinary switches and locks.</li>
          <li>Brownouts and weak internet can interrupt features.</li>
          <li>Mixed brands can be frustrating if nobody checked compatibility.</li>
          <li>Cameras, microphones and accounts raise privacy and security questions.</li>
          <li>Batteries, updates and the occasional reconnect need attention.</li>
        </ul>
        <p className="leading-relaxed text-muted-foreground">The US standards agency NIST suggests <a href="https://www.nist.gov/blogs/taking-measure/7-tips-keep-your-smart-home-safer-and-more-private-nist-cybersecurity" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">checking a maker's privacy and security record, turning on multi-factor authentication, not reusing passwords and keeping devices updated</a>.</p>
        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Smart home integration in the Philippines: what to check</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li><strong className="text-foreground">Voltage.</strong> Power here is 230V at 60Hz. Check the label for 220 to 240V, especially on items bought abroad.</li>
          <li><strong className="text-foreground">Brownouts.</strong> A small UPS can keep your router and hub running through short outages. Keep a physical key for smart locks.</li>
          <li><strong className="text-foreground">Walls.</strong> Concrete and multiple floors can weaken WiFi, so you may need mesh WiFi or LAN cable.</li>
          <li><strong className="text-foreground">Support.</strong> Ask who fixes it after installation and where replacement parts come from.</li>
        </ul>
        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Getting help with your smart home</h2>
        <p className="leading-relaxed text-muted-foreground">Smarter Home PH is a smart home installation business serving Pampanga, Tarlac and Bulacan. Send your floor plan or a room by room wish list to <a href="mailto:info@smarterhomephilippines.com" className="underline underline-offset-4">info@smarterhomephilippines.com</a>, and we'll help you plan what should connect to what.</p>
      </>
    )
  },
  6: {
    title: "Smart Home for Elderly Parents: 7 Upgrades for Safer Aging in Place",
    subtitle: "Seven small upgrades that make a parent's or grandparent's home safer, plus the privacy and brownout details most guides skip.",
    date: "February 23, 2025",
    author: "Art Gonzales",
    authorRole: "Smarter Home PH",
    authorAvatar: "",
    readTime: "5 min read",
    category: "Accessibility",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=1200&auto=format&fit=crop",
    content: (
      <>
        <p className="text-xl leading-relaxed text-foreground">
          A smart home for elderly parents or grandparents who want to stay in their own home can start with a few small devices that make it safer. Most of them work over normal home wifi.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          One honest note first. Smart devices help with daily safety, but they don't replace a caregiver or medical care.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Start with the problem, not the gadget</h2>
        <p className="leading-relaxed text-muted-foreground">
          Ask what actually worries you. For most families it's one of these:
        </p>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Falls on the way to the bathroom at night.</li>
          <li>Not knowing if they're okay when you're not there.</li>
          <li>Doors left unlocked or lost keys.</li>
          <li>Things left on, like an iron or a fan.</li>
          <li>Switches that are hard to reach.</li>
        </ul>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Seven upgrades worth doing, in order</h2>
        <ol className="list-decimal space-y-4 pl-5 leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Motion-activated night lights.</strong> Light the path from bedroom to bathroom automatically. Nobody has to find a switch in the dark.
          </li>
          <li>
            <strong className="text-foreground">Voice control.</strong> "Turn on the living room light" is easier than a switch for someone with sore hands. Keep the commands short and few. See our <Link href="/alexa" className="underline underline-offset-4">Alexa</Link> and <Link href="/google-home" className="underline underline-offset-4">Google Home</Link> pages.
          </li>
          <li>
            <strong className="text-foreground">A video doorbell.</strong> They can see and talk to a visitor from a chair, and you can check from your phone.
          </li>
          <li>
            <strong className="text-foreground">A smart lock with a PIN.</strong> No lost keys. You can give a helper a code and remove it later. Always keep a physical key as a backup.
          </li>
          <li>
            <strong className="text-foreground">Door and motion sensors for check-ins.</strong> They tell you someone is moving around without using a camera. A set-up like "no kitchen motion by 10am, send me a message" works well.
          </li>
          <li>
            <strong className="text-foreground">Smoke and leak sensors.</strong> A smart smoke alarm sends an alert to your phone, not only a loud noise in the house.
          </li>
          <li>
            <strong className="text-foreground">A smart plug with an auto-off timer.</strong> Good for a fan or small appliance that gets forgotten. Check the plug's wattage rating and don't use it for heavy loads like aircon.
          </li>
        </ol>
        <p className="leading-relaxed text-muted-foreground">
          Before buying sensors, check that the app can send an alert when nothing moves. Not every app can.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Use sensors, not cameras, inside the home</h2>
        <p className="leading-relaxed text-muted-foreground">
          Cameras inside a parent's home can feel like surveillance. Motion and door sensors answer the question you actually have: are they up and moving?
        </p>
        <p className="leading-relaxed text-muted-foreground">
          A housing project in Hong Kong uses this idea. Door sensors text volunteers if a resident's front door shows no movement for 48 hours. At home you'd set a much shorter window.
        </p>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Tell them what is installed and why.</li>
          <li>Never put cameras in bedrooms or bathrooms.</li>
          <li>Agree on who gets the alerts.</li>
        </ul>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Plan for brownouts and weak wifi</h2>
        <p className="leading-relaxed text-muted-foreground">
          When the power goes out, the router goes off and your alerts stop.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          A mini UPS for the modem and router fixes most of it. Units under ₱1,000 can keep a router on for roughly 1 to 2 hours, depending on the model.
        </p>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Make sure wifi reaches the bedroom and the bathroom.</li>
          <li>Keep a physical key for the smart lock.</li>
          <li>Set a reminder to check sensor and lock batteries every few months.</li>
        </ul>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">If you live far away</h2>
        <p className="leading-relaxed text-muted-foreground">
          Many families have someone working abroad or in another city. Shared access lets you see alerts, check the door and let in a helper without calling anyone.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Pick one platform for the whole house so there is only one app to learn.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">What it costs</h2>
        <p className="leading-relaxed text-muted-foreground">
          Smart plugs and bulbs start at a few hundred pesos each. Locks, doorbells and sensors vary a lot by brand, so ask for a written quote instead of guessing.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Test it together</h2>
        <p className="leading-relaxed text-muted-foreground">
          Sit down with them and try every device once. Leave a printed card with the three or four voice commands they'll use most.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Then check in a week later and ask what annoys them. If a device is annoying, they'll switch it off.
        </p>

        <p className="leading-relaxed text-muted-foreground">
          If you're in Pampanga, Tarlac or Bulacan and want help planning it, use our <Link href="/services" className="underline underline-offset-4">services page</Link> to list what you want room by room and send it for a quote.
        </p>
      </>
    )
  },
  7: {
    title: "How to Start a Smart Home in the Philippines",
    subtitle: "A plain guide to what a smart home is, how to begin, and the Philippine details most guides skip.",
    date: "November 11, 2026",
    author: "Art Gonzales",
    authorRole: "Smarter Home PH",
    authorAvatar: "",
    readTime: "5 min read",
    category: "Getting started",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    content: (
      <>
        <p className="text-xl leading-relaxed text-foreground">
          Knowing how to start a smart home in the Philippines is simple: you begin with one or two cheap devices that let lights, locks, cameras and aircon respond to your phone, your voice or a schedule, then add more later.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Most guides to smart homes in the Philippines talk about market growth. This one covers what you do on day one.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">What you need before you buy anything</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Home wifi that reaches the rooms you want to automate.</li>
          <li>A phone (Android or iPhone).</li>
          <li>A voice assistant you already use: Alexa, Google Home or Apple Home.</li>
        </ul>
        <p className="leading-relaxed text-muted-foreground">
          That's it. Most starter devices don't need a separate hub.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Check the box before you pay</h2>
        <p className="leading-relaxed text-muted-foreground">
          Three things trip up first-time buyers here.
        </p>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li><strong className="text-foreground">Voltage.</strong> Some listings are for the US market and are rated for 100 to 125V only. Look for 220 to 240V on bulbs and plugs sold for Philippine homes.</li>
          <li><strong className="text-foreground">2.4GHz wifi.</strong> Many cheap smart devices only connect to 2.4GHz, not 5GHz. Your router needs to have it switched on during setup.</li>
          <li><strong className="text-foreground">Bulb base.</strong> Check whether your fixtures take E27 or another base before you order a pack.</li>
        </ul>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Start small</h2>
        <p className="leading-relaxed text-muted-foreground">
          Begin with one smart plug. Once it works well on your wifi, add a bulb, then a camera. Locks and aircon control can come after.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          For the full buying order and peso prices, see <Link href={blogPath(1)} className="underline underline-offset-4">10 smart home devices to buy first</Link>.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Plan for brownouts</h2>
        <p className="leading-relaxed text-muted-foreground">
          No power means no router, and no router means your smart devices go offline.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          A small UPS for your modem and router fixes most of it. Units for under ₱1,000 can keep a router running for roughly 1 to 2 hours, depending on the model.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Two more habits help. Keep a physical key or PIN backup on any smart lock. And leave the wall switch on for smart bulbs, since cutting power at the switch makes them unreachable.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Pick one platform and stay with it</h2>
        <p className="leading-relaxed text-muted-foreground">
          Mixing five brands with five apps is the fastest way to give up on a smart home.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Choose one: <Link href="/alexa" className="underline underline-offset-4">Alexa</Link>, <Link href="/apple-home" className="underline underline-offset-4">Apple Home</Link> or <Link href="/google-home" className="underline underline-offset-4">Google Home</Link>. Devices that support Matter work across all three, so look for that label when you have a choice.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">DIY or get an installer?</h2>
        <p className="leading-relaxed text-muted-foreground">
          Plugs and bulbs are easy to do yourself. You screw them in, open the app and follow the prompts.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Call someone for the jobs that can go wrong: door locks, wired cameras, aircon controllers, and wifi that doesn't reach every room. A bad install on a lock or a camera costs more than the install itself.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Mistakes to avoid</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Buying a full kit before testing one plug.</li>
          <li>Ignoring weak wifi in the far bedroom or the garage.</li>
          <li>Skipping the backup key on a smart lock.</li>
          <li>Buying a device that only works with an app you'll never open again.</li>
        </ul>

        <p className="leading-relaxed text-muted-foreground">
          If you're in Pampanga, Tarlac or Bulacan and want help planning it, our <Link href="/services" className="underline underline-offset-4">services page</Link> lets you list what you want room by room and send it for a quote.
        </p>
      </>
    )
  },
  8: {
    title: "How to Cut Your Aircon Electricity Bill in the Philippines With a Smart Home",
    subtitle: "Five simple automations that stop the waste, what each one needs, and what a smart home can't fix.",
    date: "November 28, 2026",
    author: "Art Gonzales",
    authorRole: "Smarter Home PH",
    authorAvatar: "",
    readTime: "5 min read",
    category: "Energy",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    content: (
      <>
        <p className="text-xl leading-relaxed text-foreground">
          To cut your aircon electricity bill in the Philippines, a smart home pays for itself in one place first: the aircon. You keep the same unit and the same remote. You just stop it running when it shouldn't.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          This guide covers where the waste comes from and the five automations that fix most of it.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Where the waste comes from</h2>
        <p className="leading-relaxed text-muted-foreground">
          It's rarely the aircon itself. It's small habits that add up over a month:
        </p>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Left on in a room nobody is using.</li>
          <li>Set to the coldest setting to cool the room faster.</li>
          <li>Running with a window or door open.</li>
          <li>Started late, then turned way down to catch up.</li>
        </ul>
        <p className="leading-relaxed text-muted-foreground">
          A smart home fixes these without asking you to remember anything.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Start with the free fix</h2>
        <p className="leading-relaxed text-muted-foreground">
          Set the temperature to 25°C. The Department of Energy recommends it, and <a href="https://www.meralco.com.ph/help/faqs" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Meralco says</a> every degree lower can add 5% to 7% to what the aircon costs to run.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Quick example. If your bedroom aircon costs ₱3,000 a month at 20°C, moving to 25°C could take roughly a quarter to a third off that. Your own numbers will differ, but the direction is the same.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          The catch is that people forget, or turn it back down at 2am. Automation holds the setting for you.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Five automations that save the most</h2>
        <ol className="list-decimal space-y-4 pl-5 leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Auto-off timer.</strong> The aircon shuts off at a set time, so it isn't running all morning in an empty bedroom.
          </li>
          <li>
            <strong className="text-foreground">Cool before you arrive.</strong> Start the aircon from your phone 20 minutes before you get home. No more leaving it on all day just to walk into a cold room. This is what an <Link href="/services/climate/ac-controllers" className="underline underline-offset-4">aircon controller</Link> does.
          </li>
          <li>
            <strong className="text-foreground">Step up after you sleep.</strong> Start the night at 24°C, then raise it a degree or two an hour after bedtime. You're asleep. You won't notice.
          </li>
          <li>
            <strong className="text-foreground">Window open, aircon off.</strong> A small door or window sensor tells the aircon to switch off after a few minutes if someone opens the window.
          </li>
          <li>
            <strong className="text-foreground">Follow the room, not the clock.</strong> A temperature sensor placed where you actually sit lets the aircon react to the real room. The unit's own sensor only reads the air next to it.
          </li>
        </ol>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Then look at the quiet power users</h2>
        <p className="leading-relaxed text-muted-foreground">
          The aircon gets the blame, but other things pull power all day. The water dispenser, the TV corner and the PC setup are common ones.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          An <Link href="/services/appliances/energy-plugs" className="underline underline-offset-4">energy monitoring plug</Link> shows how many watts each one uses. Then you can cut the ones that waste power on standby. One warning: a basic smart plug is not for aircon. Check the plug's maximum load before you use it on anything heavy.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Check before you buy</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li><strong className="text-foreground">Your aircon type.</strong> Most split-type units with an infrared remote work with a controller. Confirm the brand and model first.</li>
          <li><strong className="text-foreground">Wifi in that room.</strong> A controller that drops off wifi misses its commands. Test your signal in the bedroom before you order.</li>
          <li><strong className="text-foreground">2.4GHz.</strong> Many controllers and sensors only connect to 2.4GHz, so keep it switched on at your router.</li>
          <li><strong className="text-foreground">Voltage.</strong> Look for 220 to 240V on anything that plugs into the wall.</li>
        </ul>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Plan for brownouts</h2>
        <p className="leading-relaxed text-muted-foreground">
          No power means no router, and no router means your schedules and phone control stop until it's back.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          A small UPS for your modem and router helps. After a brownout, check that your schedules are running again before you rely on them for the night.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">What a smart home can't fix</h2>
        <p className="leading-relaxed text-muted-foreground">
          Automation won't help an aircon with a dirty filter, a unit too big or too small for the room, or a room that takes the afternoon sun. Clean the filter first and shade the window. Then automate.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Quick answers</h2>
        <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
          <li><strong className="text-foreground">Do I need a new aircon?</strong> No. A controller works with the one you have, if it uses an infrared remote.</li>
          <li><strong className="text-foreground">Is it worth it for one aircon?</strong> If it runs every day, usually yes. If you only use it a few nights a month, start with the 25°C setting and skip the hardware.</li>
          <li><strong className="text-foreground">Can I do it myself?</strong> A controller is doable if you're comfortable with apps and wifi. Get help if your wifi is weak or you have several units to set up.</li>
        </ul>

        <p className="leading-relaxed text-muted-foreground">
          In Pampanga, Tarlac or Bulacan and want this set up room by room? Use our <Link href="/services" className="underline underline-offset-4">services page</Link> to list your aircons and send it for a written quote.
        </p>
      </>
    )
  },
  9: {
    title: "Does CCTV Stop Burglars in the Philippines? What Worked in Our Neighborhood",
    subtitle: "Ten years, 28 burglaries and 24 homes with cameras. Why CCTV alone falls short, and what we used instead.",
    date: "December 1, 2026",
    author: "Art Gonzales",
    authorRole: "Smarter Home PH",
    authorAvatar: "",
    readTime: "4 min read",
    category: "Security",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop",
    content: (
      <>
        <p className="text-xl leading-relaxed text-foreground">
          Does CCTV stop burglars in the Philippines? In our neighborhood, not really. Most Filipino homeowners buy cameras first because it feels like the obvious move. After ten years here, I don't think it works that way.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">What happened in our neighborhood</h2>
        <p className="leading-relaxed text-muted-foreground">
          In the ten years we've lived here, there were 28 burglary incidents. 24 of those homes had a CCTV system.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          So the cameras were there. They recorded everything. The burglaries happened anyway.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Our house never had that problem. We didn't have more cameras than anyone else. What we had was motion sensors and smart lighting.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          To be fair, this is one neighborhood and not a lab study. I can't tell you the exact share of homes here that had CCTV, so treat this as what we saw, not as proof. But the pattern is hard to ignore.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">Why CCTV doesn't stop a burglar</h2>
        <p className="leading-relaxed text-muted-foreground">
          A camera records what already happened. It doesn't do anything in the moment. A few reasons it falls short:
        </p>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li><strong className="text-foreground">Nobody is watching.</strong> Most home systems record to a box and that's it. If no one checks the feed live, the footage only helps you after the loss.</li>
          <li><strong className="text-foreground">Burglars cover up.</strong> Masks, caps and hoodies are cheap. Footage of a covered face doesn't help much.</li>
          <li><strong className="text-foreground">Cameras get ignored.</strong> Someone who has already decided to break in isn't going to walk away because of a dome on the wall.</li>
          <li><strong className="text-foreground">Footage arrives late.</strong> You find out when you get home, or when a neighbor tells you.</li>
        </ul>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">What the research says</h2>
        <p className="leading-relaxed text-muted-foreground">
          This matches the research. A 40-year review of CCTV studies (Piza, Welsh, Farrington and Thomas, 2019) found that CCTV is linked to a modest drop in crime. The biggest and most consistent effects were in car parks. Schemes with active monitoring did better than passive ones. Schemes that combined cameras with other measures did better than cameras alone.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          In other words, cameras can help, but they work best as one layer, and they work better when someone is actually watching.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">What worked for us: motion sensors and smart lighting</h2>
        <p className="leading-relaxed text-muted-foreground">
          Burglars like dark, quiet and unnoticed. Motion sensors and lighting take that away.
        </p>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li><strong className="text-foreground">Motion sensors cover the entry points.</strong> Gate, side of the house, back door, windows. The moment something moves, you know.</li>
          <li><strong className="text-foreground">Lights come on right away.</strong> A dark yard turns into a lit one in a second. That alone makes a lot of people leave.</li>
          <li><strong className="text-foreground">You get alerted live.</strong> A notification on your phone or a light or sound inside the house tells you now, not tomorrow.</li>
          <li><strong className="text-foreground">The house looks lived in.</strong> Smart lighting on a schedule makes it look like someone is home even when the family is out.</li>
        </ul>
        <p className="leading-relaxed text-muted-foreground">
          The difference is simple. CCTV tells you what happened. Sensors and lighting act while it's happening, so the burglar is the one who feels watched.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">How to set it up at home</h2>
        <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Walk around your house at night and list every dark spot and entry point.</li>
          <li>Put motion-activated lights on those spots first.</li>
          <li>Add motion or door and window sensors that send an alert to your phone.</li>
          <li>Set up lighting routines so the house looks occupied when you're out.</li>
          <li>Keep your cameras. Use them as a backup layer, not as the main defense.</li>
        </ol>
        <p className="leading-relaxed text-muted-foreground">
          All of this works with <Link href="/alexa" className="underline underline-offset-4">Alexa</Link>, <Link href="/google-home" className="underline underline-offset-4">Google Home</Link> and <Link href="/apple-home" className="underline underline-offset-4">Apple Home</Link>, so you can start small and add more later. Our <Link href={blogPath(2)} className="underline underline-offset-4">budget security guide</Link> lists what to buy and in what order.
        </p>

        <h2 className="text-3xl sm:text-4xl mt-14 mb-4">The bottom line</h2>
        <p className="leading-relaxed text-muted-foreground">
          CCTV isn't useless. It helps with evidence and with identifying people after the fact. But if it's the only thing protecting your home, it's not enough.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          In our neighborhood, 24 of 28 burglarized homes had cameras. The one that never got hit relied on sensors and lights.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Want help planning a setup for your home? See our <Link href="/services/security" className="underline underline-offset-4">security services</Link> or email <a href="mailto:info@smarterhomephilippines.com" className="underline underline-offset-4">info@smarterhomephilippines.com</a>.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Source: Piza, E. L., Welsh, B. C., Farrington, D. P., and Thomas, A. L. (2019). <a href="https://doi.org/10.1111/1745-9133.12419" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">CCTV surveillance for crime prevention: A 40-year systematic review with meta-analysis</a>. Criminology &amp; Public Policy, 18(1), 135-159.
        </p>
      </>
    )
  }
}

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params)
  const id = blogSlugToId(resolvedParams.slug) ?? 0

  const chiyu = getChiyuPost(resolvedParams.slug)
  const post =
    BLOG_POSTS_DETAIL[id] ??
    (chiyu
      ? {
          title: chiyu.title,
          subtitle: chiyu.description,
          date: chiyu.date,
          author: chiyu.author,
          authorRole: "Smarter Home PH",
          authorAvatar: "",
          readTime: chiyu.readTime,
          category: chiyu.category,
          image: chiyu.image,
          content: <div className={HTML_BODY} dangerouslySetInnerHTML={{ __html: chiyu.content }} />,
        }
      : undefined)

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="container flex flex-1 flex-col items-start justify-center gap-6 py-24">
          <p className="eyebrow">404</p>
          <h1 className="text-5xl sm:text-6xl">Post not found.</h1>
          <p className="max-w-md text-muted-foreground">
            The article you are looking for does not exist or has been archived.
          </p>
          <Button asChild className="rounded-full">
            <Link href="/blog">Back to the journal</Link>
          </Button>
        </main>
        <SiteFooter />
      </div>
    )
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({ title: post.title, text: post.subtitle, url: window.location.href })
        .catch(console.error)
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success("Article link copied to clipboard")
    }
  }

  const otherPosts = Object.entries(BLOG_POSTS_DETAIL)
    .filter(([key]) => parseInt(key) !== id)
    .slice(0, 2)
    .map(([key, val]) => ({ id: parseInt(key), ...val }))

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <article>
          <header className="border-b">
            <div className="container pb-12 pt-12 md:pb-16 md:pt-16"><div className="max-w-4xl">
              <Link
                href="/blog"
                className="eyebrow inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Journal
              </Link>
              <p className="eyebrow mt-10 text-primary-ink">
                {post.category} · {post.readTime}
              </p>
              <h1 className="mt-4 text-balance text-5xl leading-[1.03] sm:text-6xl lg:text-7xl">{post.title}</h1>
              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">{post.subtitle}</p>
              <p className="eyebrow mt-8">
                By {post.author}, {post.authorRole} · {post.date}{post.updated ? ` · Updated ${post.updated}` : ""}
              </p>
            </div></div>
          </header>

          <div className="container grid gap-16 py-16 lg:grid-cols-12 lg:py-20">
            <div className="max-w-2xl space-y-6 lg:col-span-8">
              {post.content}

              <div className="!mt-16 flex items-center justify-between border-y py-5">
                <Button variant="outline" size="sm" onClick={handleShare} className="gap-2 rounded-full">
                  <Share2 className="h-3.5 w-3.5" /> Share
                </Button>
                <Link href="/blog" className="text-sm underline-offset-4 hover:underline">
                  All posts
                </Link>
              </div>
            </div>

            <aside className="space-y-12 lg:col-span-4">
              <div className="rounded-xl border border-primary/30 bg-primary/10 p-8 text-foreground">
                <h2 className="text-3xl leading-tight">Ready to price your own setup?</h2>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                  Pick a service, list what you want in each room and send it to us for a written quote.
                </p>
                <Button
                  asChild
                  className="mt-6 h-11 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Link href="/services">
                    Plan by room <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div>
                <p className="eyebrow mb-2">Keep reading</p>
                <ul>
                  {otherPosts.map((other) => (
                    <li key={other.id} className="border-t last:border-b">
                      <Link href={blogPath(other.id)} className="group block py-5">
                        <p className="eyebrow text-primary-ink">{other.category}</p>
                        <p className="mt-2 font-display text-2xl leading-snug transition-transform duration-300 group-hover:translate-x-1">
                          {other.title}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  )
}
