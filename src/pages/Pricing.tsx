import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

const plans = [
  { tier:"01 / GRASSROOTS", name:"Free", price:"₹0", desc:"Perfect for local student clubs and open developer communities getting started.", features:["Up to 100 registrations","Custom Event Microsite","Basic QR Ticket Scanner"], button:"Get Started", style:"normal" },
  { tier:"02 / GROWTH", name:"Growth", price:"₹2,999", desc:"Designed for scaling campus tech societies and regional developer groups.", features:["Up to 500 registrations","Advanced Registration Custom Fields","Downloadable CSV Participant Reports"], button:"Choose Growth", style:"normal" },
  { tier:"03 / PRO", name:"Pro", price:"₹9,999", desc:"For professional tech networks needing advanced judging & chat ecosystems.", features:["Unlimited registrations","In-Platform Community Chat","Digital Judge Scoring Panel"], button:"Upgrade Now", style:"pro" },
  { tier:"04 / ENTERPRISE", name:"Enterprise", price:"Custom", desc:"Tailored for corporate sponsors, large tech-fests, and multi-city events.", features:["Custom Branding & White-labeling","Dedicated Venue Support Managers","Custom API Integration Modules"], button:"Talk to Sales", style:"normal" },
] as const;

export default function Pricing() {
 return <Layout>
  <section className="py-4">
   <div className="mx-auto max-w-3xl text-center"><span className="rounded-full border border-white/10 bg-white/[.03] px-3 py-1 text-xs font-bold tracking-wider text-[#ff9100]">TRANSPARENT PRICING</span><h1 className="mt-5 text-4xl font-extrabold">Flexible Plans for Every Scale</h1><p className="mt-4 leading-7 text-[#8b949e]">From local campus clubs to multi-city tech summits, choose the infrastructure tier that fits your event.</p></div>
   <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
    {plans.map(p=><article key={p.name} className={`relative flex flex-col rounded-3xl border p-7 ${p.style==="pro"?"border-[#ff9100]/50 bg-gradient-to-br from-[#ff3c00] to-[#ff9100] text-black shadow-2xl shadow-[#ff3c00]/20":"border-white/10 bg-[#111215]"}`}>
      {p.style==="pro" && <span className="absolute right-5 top-5 rounded-full bg-black px-3 py-1 text-xs font-bold text-white">Most Popular</span>}
      <div className={`text-xs font-bold tracking-wider ${p.style==="pro"?"text-black/70":"text-[#8b949e]"}`}>{p.tier}</div>
      <h2 className="mt-7 text-2xl font-extrabold">{p.name}</h2>
      <div className="mt-3 text-3xl font-extrabold">{p.price} <span className={`text-sm font-medium ${p.style==="pro"?"text-black/60":"text-[#8b949e]"}`}>{p.price!=="Custom"&&"/ event"}</span></div>
      <p className={`mt-4 min-h-20 text-sm leading-6 ${p.style==="pro"?"text-black/70":"text-[#8b949e]"}`}>{p.desc}</p>
      <ul className="mt-5 space-y-4">{p.features.map(f=><li key={f} className="flex gap-3 text-sm"><Check size={17} className={`mt-0.5 shrink-0 ${p.style==="pro"?"text-black":"text-[#ff9100]"}`}/><span>{f}</span></li>)}</ul>
      <button onClick={()=>alert(p.name==="Enterprise"?"Opening Enterprise contact modal...":`Selected ${p.name} Plan (${p.price}). Redirecting to checkout...`)} className={`mt-8 w-full rounded-xl px-4 py-3 text-sm font-bold transition hover:-translate-y-0.5 ${p.style==="pro"?"bg-black text-white":"border border-white/15 bg-white/[.03] hover:bg-white/[.07]"}`}>{p.button}</button>
    </article>)}
   </div>
  </section>
  <div className="mt-10 text-center text-sm text-[#8b949e]">Need a custom setup? <Link to="/login" className="font-bold text-[#ff9100]">Talk to the Planfest team →</Link></div>
 </Layout>;
}