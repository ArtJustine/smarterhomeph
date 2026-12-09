// Articles scheduled from Chiyu land here. Chiyu adds each new entry right after the
// opening line of CHIYU_POSTS, newest first. Do not rename that line.
// `content` is HTML. The older posts (ids 1 to 9) stay as JSX in app/blog/[slug]/page.tsx.

export type ChiyuPost = {
  slug: string
  title: string
  description: string // meta description
  excerpt: string
  author: string
  date: string // "December 7, 2026"
  isoDate: string // "2026-12-07"
  category: string
  readTime: string
  image: string
  content: string
}

export const CHIYU_POSTS: ChiyuPost[] = [
  {
    slug: "smart-plug-for-christmas-lights",
    title: "Smart Plug for Christmas Lights: Check the Load, the Spot and the Sticker First",
    description: "Before you put Christmas lights on a smart plug in the Philippines, check the PS or ICC sticker, the plug's load rating and whether it is made for indoors or outdoors.",
    excerpt: "A smart plug makes Christmas lights easy, but three checks come first: the certification sticker, the plug's load rating and the spot where it will sit.",
    author: "Art Gonzales",
    date: "December 9, 2026",
    isoDate: "2026-12-09",
    category: "Lighting",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    content: `<p>A smart plug for Christmas lights sounds like the easiest upgrade of the season. Plug in the lights, set a schedule, done.</p>
<p>It mostly is. But three checks come before the schedule, and most guides skip them. We went through the DTI notices and the plug makers' own spec pages to pull them together.</p>
<h2>Check 1: the sticker on the lights</h2>
<p>The Philippines has mandatory certification for many Christmas lights. <a href="https://dti.gov.ph/regions/region-11/dti-11-reminds-consumers-prioritize-safety-when-buying-christmas-lights">DTI says</a> to look for the PS mark or the ICC sticker, and you can look up the PS or ICC number on the DTI-BPS approved list.</p>
<p>Don't assume every set needs one, though. <a href="https://www.sunstar.com.ph/davao/dti-davao-reiterates-mandatory-certification-for-christmas-lights">SunStar's report on DTI Davao</a> says indoor sets and sets marked for indoor/outdoor use are covered. Outdoor-only sets, rope lights, DC sets, neon lights and sets with a power adapter are exempt.</p>
<p>If your set has no mark, ask the seller which group it falls in before you plug it in.</p>
<h2>Check 2: the plug's load rating</h2>
<p>Every plug has a maximum load, and your lights add up fast when you run several strings. Watts equal volts times amps, and the label on each set or its box usually lists the watts. Add them up and stay well under the plug's number.</p>
<p>Ratings differ by model and region. For example, <a href="https://www.tapo.com/sg/product/tapo-p110-smart-plug/v1/specs">Tapo's Singapore spec page for the P110</a> lists 2990W at 13A. <a href="https://www.tapo.com/pl/faq/1072/">Tapo's help page</a> says limits differ by model and region, and warns about power adapters rated 60 to 75W, because their start-up surge can damage the plug.</p>
<p>Read the label on the exact plug you buy. Don't trust a number from another country's page.</p>
<h2>Check 3: indoors or outdoors</h2>
<p>A regular smart plug is made for indoor use. The P110 page above lists an operating range of 0 to 35 °C and 10 to 90% humidity, non-condensing, and it does not say outdoor.</p>
<p>For a porch or garden, you need an outdoor plug. <a href="https://www.tapo.com/ph/product/tapo-p400m-smart-plug">Tapo's Philippines page for the P400M</a> lists IP65 weatherproofing and two outlets. The lights still have to be rated for outdoor use too.</p>
<p>One limit: we could not confirm the P400M's plug shape for Philippine sockets. Check the plug type on the product page or box before you order.</p>
<h2>A simple routine</h2>
<p>Keep it simple. On at dusk, off at bedtime.</p>
<ul>
<li><strong>Schedule:</strong> <a href="https://www.tapo.com/ph/product/smart-plug/tapo-p100/">Tapo's page</a> says you can preset a schedule and make countdown timers. If your app has a sunset option, use it. If not, a fixed time like 6pm works.</li>
<li><strong>Group the lights:</strong> Put the whole tree or window on one plug so one switch handles it all, within the load limit.</li>
<li><strong>After a brownout:</strong> Check the app setting for what the plug does when power returns. For lights, "off" is the safest choice. We cover this in our <a href="/blog/smart-home-brownout-philippines">brownout guide</a>.</li>
</ul>
<h2>The quick checklist</h2>
<ol>
<li><strong>Sticker:</strong> Look for the PS mark or ICC sticker on indoor and indoor/outdoor sets.</li>
<li><strong>Watts:</strong> Add up every set on the plug and compare it to the plug's label.</li>
<li><strong>Spot:</strong> Indoor plug for indoor lights. Weatherproof plug and outdoor-rated lights outside.</li>
<li><strong>Plug shape:</strong> Make sure it fits your socket before you order.</li>
<li><strong>Power back:</strong> Set what the plug does after a brownout.</li>
</ol>
<h2>What a smart plug won't fix</h2>
<p>A smart plug does not make an uncertified set safe. It also won't save you if you overload it. It only controls when the power goes on and off.</p>
<h2>Our verdict</h2>
<p>Yes, use one. It saves you from walking to the socket every night and from leaving the lights on while everyone sleeps. Just check the sticker, the load and the spot first, and the schedule takes two minutes.</p>
<p>If you want help planning your lights or the rest of your home, use our <a href="/services">services page</a> or <a href="/contact">contact us</a>.</p>
<p>Do you run your Christmas lights on a schedule, or do you still switch them by hand?</p>`,
  },
  {
    slug: "smart-home-brownout-philippines",
    title: "Smart Home Brownout Philippines: What Breaks and How to Keep It Working",
    description: "What happens to a smart home in a Philippine brownout, plus cheap fixes: a mini UPS for your router, local control and safe settings when power returns.",
    excerpt: "A brownout does not ruin a smart home, but it breaks three things first: your wifi, your schedules and what your devices do when power returns. Here is what to fix, in order.",
    author: "Art Gonzales",
    date: "December 7, 2026",
    isoDate: "2026-12-07",
    category: "Power",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    content: `<p>Smart home brownout problems in the Philippines come down to three things: your wifi, your schedules, and what your devices do when the power comes back.</p>
<p>The good news is that a brownout does not ruin a smart home. A few cheap fixes cover most of it. I'll go through what actually breaks, then the fixes in the order I'd do them.</p>
<h2>What happens to a smart home when the power goes out</h2>
<p>Most of it is what you'd guess:</p>
<ul>
<li><strong>Lights, plugs and fans</strong> go off like any normal ones. A smart bulb with no power does nothing. <a href="https://www.howtogeek.com/403888/what-happens-to-your-smarthome-when-the-power-goes-out">How-To Geek</a> makes the same point.</li>
<li><strong>Your router and modem</strong> go off too. Every wifi device loses the network, and phone control stops.</li>
<li><strong>Cameras</strong> go dark unless they run on a battery or a backup supply.</li>
<li><strong>Smart locks</strong> are the exception. They run on batteries, so the lock keeps working. Keep a physical key anyway, in case the batteries die.</li>
</ul>
<p>The router is the weak spot. Once it is off, even devices that still have power can't hear your phone.</p>
<h2>Brownout or voltage dip?</h2>
<p>Two different problems get called "brownout" here. One is a full power cut. The other is a voltage dip, where power is still on but unstable. <a href="https://www.ecoflow.com/ph/blog/power-fluctuation">EcoFlow explains the difference</a>, and it matters because dips can hurt devices that stay plugged in.</p>
<p>Rotational brownouts are planned cuts. <a href="https://www.ecoflow.com/ph/blog/rotational-brownout-philippines">According to EcoFlow Philippines</a>, NGCP can instruct utilities to cut power to selected areas when the grid is short. There is no fixed length, so plan for a few hours at least.</p>
<h2>Fix 1: put your router and modem on a mini UPS</h2>
<p>This is the cheapest fix with the biggest effect. A mini UPS is a small battery box that sits between the wall adapter and your router. When power drops, the router keeps running.</p>
<p>Listings I checked on <a href="https://www.lazada.com.ph/trending/Uninterrupted-Power-Supply-Best-Price/8672076">Lazada</a> in December 2026 ran from about ₱280 for a basic 12V 1.5A unit to about ₱1,700 for a bigger one with PoE for cameras. Confirm prices before you order.</p>
<p>Check these before you buy:</p>
<ol>
<li><strong>Voltage.</strong> Read the label on your router's adapter. Most mini UPS units offer 5V, 9V or 12V. Match it exactly.</li>
<li><strong>Amps.</strong> The UPS must supply at least what your adapter does. A modem and a router can need two outputs.</li>
<li><strong>Run time.</strong> One <a href="https://www.newegg.ca/p/2VH-024H-00Z96">20,800mAh listing</a> claims up to 10 hours for a router and modem drawing 18W. Treat seller hours as a best case.</li>
<li><strong>The hub too.</strong> If you run a hub, put it on backup as well. A router with no hub still leaves your automations stuck.</li>
</ol>
<p>For a longer outage, such as a typhoon that takes lines down for days, a mini UPS only buys you hours. <a href="https://anker.ph/blogs/news/why-backup-power-matters">Anker's Philippines blog</a> notes that typhoon outages can last days. That is a bigger backup power question than a smart home one.</p>
<h2>Fix 2: choose devices that work without the internet</h2>
<p>Your internet can drop even when the power is fine. Devices that depend on a maker's cloud stop when that link is gone.</p>
<p><a href="https://www.home-assistant.io/faq/works-without-internet/">Home Assistant's own FAQ</a> says it keeps working without internet, and that local protocols like Zigbee, Z-Wave, Matter and Thread are the most reliable way to ride out an outage. The catch is any brand that needs its own cloud.</p>
<p>That is how we run our home in Mabalacat. Home Assistant handles the logic locally, and Alexa, Apple Home and Google Home sit on top. You can see the setup in the <a href="/case-studies/mabalacat-home">Mabalacat home case study</a>.</p>
<p>One limit to know: control from outside the house still needs internet.</p>
<h2>Fix 3: plan for when the power comes back</h2>
<p>This is the part most guides skip. Power coming back is a risk too.</p>
<ul>
<li><strong>Heavy appliances first.</strong> <a href="https://www.sunstar.com.ph/cebu/why-metro-cebu-faces-rotational-brownouts-how-to-safeguard-your-home">SunStar's guide for Cebu</a> says the moment power returns is when appliances are most at risk, and suggests unplugging the fridge, aircon and computers when the lights go out. Switch the aircon back on only after the power looks steady.</li>
<li><strong>Lights at 3am.</strong> Many smart bulbs and plugs let you choose what they do when power returns: on, off, or the last state. Check this setting in the app. "Off" is the safest default for bedrooms.</li>
<li><strong>Schedules.</strong> After a brownout, check that your schedules are running again before you rely on them for the night.</li>
<li><strong>Aircon.</strong> Don't put the aircon on a basic smart plug. Check the plug's maximum load first. We cover this in our <a href="/blog/cut-aircon-electricity-bill-philippines">aircon bill guide</a>.</li>
</ul>
<h2>A quick checklist</h2>
<ol>
<li>Put the router and modem on a mini UPS that matches their voltage.</li>
<li>Put your hub on backup too.</li>
<li>Prefer devices that control locally over cloud-only ones.</li>
<li>Set bulbs and plugs to stay off when power returns.</li>
<li>Keep a physical key for every smart lock.</li>
<li>After every brownout, check your schedules.</li>
</ol>
<h2>What this won't fix</h2>
<p>A mini UPS won't run an aircon, a fridge or a water pump. It also won't save a device from a hard voltage spike. For that, a surge protector or an AVR on the appliance helps. And if your brownouts last all day, you need a proper backup power plan.</p>
<h2>Quick answers</h2>
<ul>
<li><strong>Does a smart home work during a brownout?</strong> Only the parts that still have power. Put the router and hub on a mini UPS and the automations keep running for a few hours.</li>
<li><strong>Do I need Home Assistant?</strong> No. But a local hub makes outages much less annoying. Any hub that controls devices locally helps.</li>
<li><strong>Will my smart lock still open?</strong> Yes, as long as the batteries have charge. Keep a physical key.</li>
<li><strong>Is a mini UPS safe for my router?</strong> Yes, if the voltage matches the adapter label. A wrong voltage can damage it, so read the label twice.</li>
</ul>
<h2>Want help planning yours?</h2>
<p>If you're in Pampanga, Tarlac or Bulacan, our <a href="/services">services page</a> lets you list what you want room by room. You can also read the <a href="/faqs">FAQ on brownouts and internet outages</a>, or start with <a href="/blog/how-to-start-a-smart-home-philippines">how to start a smart home in the Philippines</a>. If you want to ask something first, use the <a href="/contact">contact page</a>.</p>`,
  },
]

export const getChiyuPost = (slug: string) => CHIYU_POSTS.find((p) => p.slug === slug)
